const { Router } = require("express");
const User = require("../models/user");
const Blog = require("../models/blog");
const Comment = require("../models/comments");
const upload = require("../middlewares/upload");
const { createTokenForUser } = require("../services/authentication");

const router = Router();
const cookieOptions = () => ({ httpOnly: true, sameSite: process.env.COOKIE_SAME_SITE || "lax", secure: process.env.COOKIE_SECURE === "true" || (process.env.NODE_ENV === "production" && process.env.COOKIE_SAME_SITE === "none"), path: "/" });
const userDto = (user) => user ? ({ id: String(user._id), name: user.fullName, email: user.email, username: String(user._id), avatar: user.profileImage || "", bio: "" }) : null;
const blogDto = (blog) => ({ id: String(blog._id), title: blog.title, description: "", content: blog.body, cover: blog.coverImageURL || "", author: userDto(blog.createdBy), category: "Stories", tags: [], publishedAt: blog.createdAt, readingMinutes: Math.max(1, Math.ceil(String(blog.body || "").replace(/<[^>]*>/g, " ").trim().split(/\s+/).filter(Boolean).length / 200)), status: "published" });
const fail = (res, status, message) => res.status(status).json({ error: message });
const requireUser = (req, res, next) => req.user ? next() : fail(res, 401, "Please sign in to continue.");

router.get("/auth/me", (req, res) => res.json({ user: req.user ? { id: String(req.user._id), name: req.user.fullName, email: req.user.email, username: String(req.user._id), avatar: req.user.profileImage || "", bio: "" } : null }));
router.post("/auth/signin", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return fail(res, 400, "Email and password are required.");
    const token = await User.matchPasswordAndGenerateToken(email.toLowerCase(), password);
    res.cookie("token", token, cookieOptions());
    const user = await User.findOne({ email: email.toLowerCase() });
    return res.json({ user: userDto(user) });
  } catch { return fail(res, 401, "Email or password is incorrect."); }
});
router.post("/auth/register", upload("profileImage"), async (req, res) => {
  try {
    const { fullName, email, password, confirmPassword } = req.body;
    if (!fullName?.trim() || !email?.trim() || !password) return fail(res, 400, "Name, email, and password are required.");
    if (password.length < 6) return fail(res, 400, "Password must be at least 6 characters.");
    if (confirmPassword && confirmPassword !== password) return fail(res, 400, "Passwords do not match.");
    const normalizedEmail = email.toLowerCase();
    if (await User.exists({ email: normalizedEmail })) return fail(res, 409, "Email is already registered.");
    const user = await User.create({ fullName: fullName.trim(), email: normalizedEmail, password, profileImage: req.file?.path || undefined });
    const token = createTokenForUser(user);
    res.cookie("token", token, cookieOptions());
    return res.status(201).json({ user: userDto(user) });
  } catch (error) { return fail(res, 500, error.message || "Registration failed."); }
});
router.post("/auth/logout", (req, res) => res.clearCookie("token", cookieOptions()).json({ success: true }));

router.get("/blogs", async (_req, res) => {
  try { const blogs = await Blog.find({}).populate("createdBy", "fullName profileImage").sort({ createdAt: -1 }); return res.json(blogs.filter(b => b.createdBy).map(blogDto)); }
  catch (error) { return fail(res, 500, error.message); }
});
router.get("/users/:id", async (req, res) => {
  try { const user = await User.findById(req.params.id).select("fullName profileImage"); return user ? res.json(userDto(user)) : fail(res, 404, "Author not found."); }
  catch (error) { return fail(res, 400, error.message || "Author could not be loaded."); }
});
router.get("/blogs/:id", async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate("createdBy", "fullName profileImage");
    if (!blog || !blog.createdBy) return fail(res, 404, "Story not found.");
    const comments = await Comment.find({ blogId: blog._id }).populate("createdBy", "fullName profileImage").sort({ createdAt: 1 });
    return res.json({ ...blogDto(blog), canEdit: Boolean(req.user && String(req.user._id) === String(blog.createdBy._id)), comments: comments.filter(c => c.createdBy).map(c => ({ id: String(c._id), blogId: String(c.blogId), author: userDto(c.createdBy), content: c.content, createdAt: c.createdAt })) });
  } catch (error) { return fail(res, 400, error.message || "Story could not be loaded."); }
});
router.post("/blogs", requireUser, upload("coverImage"), async (req, res) => {
  try {
    const { title, body } = req.body;
    if (!title?.trim() || !body?.trim()) return fail(res, 400, "Title and story content are required.");
    const blog = await Blog.create({ title: title.trim(), body: body.trim(), createdBy: req.user._id, coverImageURL: req.file?.path || null });
    await blog.populate("createdBy", "fullName profileImage");
    return res.status(201).json(blogDto(blog));
  } catch (error) { return fail(res, 500, error.message); }
});
router.put("/blogs/:id", requireUser, upload("coverImage"), async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return fail(res, 404, "Story not found.");
    if (String(blog.createdBy) !== String(req.user._id)) return fail(res, 403, "You can only edit your own stories.");
    if (!req.body.title?.trim() || !req.body.body?.trim()) return fail(res, 400, "Title and story content are required.");
    blog.title = req.body.title.trim(); blog.body = req.body.body.trim();
    if (req.file) blog.coverImageURL = req.file.path;
    await blog.save(); await blog.populate("createdBy", "fullName profileImage");
    return res.json(blogDto(blog));
  } catch (error) { return fail(res, 400, error.message); }
});
router.delete("/blogs/:id", requireUser, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return fail(res, 404, "Story not found.");
    if (String(blog.createdBy) !== String(req.user._id)) return fail(res, 403, "You can only delete your own stories.");
    await Comment.deleteMany({ blogId: blog._id }); await blog.deleteOne();
    return res.json({ success: true });
  } catch (error) { return fail(res, 400, error.message); }
});
router.post("/comments", requireUser, async (req, res) => {
  try {
    const { blogId, content } = req.body;
    if (!content?.trim()) return fail(res, 400, "Comment cannot be empty.");
    if (!await Blog.exists({ _id: blogId })) return fail(res, 404, "Story not found.");
    const comment = await Comment.create({ blogId, content: content.trim(), createdBy: req.user._id });
    await comment.populate("createdBy", "fullName profileImage");
    return res.status(201).json({ id: String(comment._id), blogId: String(comment.blogId), author: userDto(comment.createdBy), content: comment.content, createdAt: comment.createdAt });
  } catch (error) { return fail(res, 400, error.message); }
});

module.exports = router;
