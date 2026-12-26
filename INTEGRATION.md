# BilliBlogger integration notes

## Architecture

The existing backend is Express 5 with Mongoose/MongoDB, EJS pages, a JWT stored in the `token` cookie, and Cloudinary-backed Multer uploads. The supplied Lovable frontend is React 19, TypeScript, TanStack Start/Router, Tailwind CSS 4, and Vite. Its design and routing remain the frontend foundation.

The React app talks to JSON endpoints mounted under `/api`. The existing EJS routes remain available. The API uses the existing user, blog, and comment models and does not change their schemas.

## API map

| Frontend feature | Method and endpoint | Access | Data behavior |
| --- | --- | --- | --- |
| Homepage, Explore, Search | `GET /api/blogs` | Public | Existing blog documents, newest first, with author fields |
| Story detail | `GET /api/blogs/:id` | Public | Blog plus comments and authors |
| Register | `POST /api/auth/register` | Public | Multipart `fullName`, `email`, `password`, optional `confirmPassword`, optional `profileImage` |
| Login | `POST /api/auth/signin` | Public | JSON `email`, `password`; sets the existing `token` cookie |
| Current account | `GET /api/auth/me` | Cookie | Returns the signed-in user or `null` |
| Logout | `POST /api/auth/logout` | Cookie | Clears the existing `token` cookie |
| Create story | `POST /api/blogs` | Cookie | Multipart `title`, `body`, optional `coverImage` |
| Edit story | `PUT /api/blogs/:id` | Owner cookie | Same payload; an omitted cover keeps its existing URL |
| Delete story | `DELETE /api/blogs/:id` | Owner cookie | Removes that story and its comments |
| Add comment | `POST /api/comments` | Cookie | JSON `blogId`, `content` |
| Public profile | `GET /api/users/:id` | Public | Public name and profile image only |

The existing database has no description, category, tags, drafts, likes, bookmarks, follows, profile bio, or password reset fields/flows. The frontend does not persist those values. Comments and story content use the existing schemas.

## Local development

1. Keep the existing backend `.env` and its database/Cloudinary values private and unchanged.
2. In the frontend folder, copy `.env.example` to `.env.local` and set `VITE_API_BASE_URL=http://localhost:8000`.
3. In the backend environment, set `FRONTEND_ORIGINS` to the actual Vite development origin (for example `http://localhost:5173` or the port printed by Vite).
4. Start the backend with `npm run dev` from the workspace root.
5. Start the Lovable frontend with `npm run dev` from `screenshot-to-scene-9289-main`.

## Deployment configuration

The frontend uses TanStack Start with the Lovable Vite/Nitro wrapper, explicitly pinned to Nitro's `node-server` preset for Render. Deploy it as a Node web service with the frontend folder as its root directory, build command `npm run build`, and start command `node .output/server/index.mjs`. Nitro reads Render's injected `PORT`; set `NITRO_HOST=0.0.0.0` in the frontend service environment so it binds on all interfaces. The existing Express service continues to serve its EJS routes and `/api` on Render. Set the frontend's `VITE_API_BASE_URL` to the Render backend origin. Set backend `FRONTEND_ORIGINS` to the exact deployed frontend origin. For cross-site cookies, also set `COOKIE_SAME_SITE=none` and `COOKIE_SECURE=true`. Local development can use the default `lax` cookie setting.

No production service, environment value, database, or deployment was changed as part of this integration.
