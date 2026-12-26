# 🐱 BilliBlogger

### A Full-Stack Blogging Platform

BilliBlogger is a full-stack blogging web application that allows users to explore blog content and manage their own posts. Built with Node.js, Express.js, MongoDB, and EJS, the project demonstrates practical full-stack web development, authentication, database management, and image upload integration.

🔗 **Live Demo:** [BilliBlogger](https://billi-blogger-1.onrender.com/)

📂 **Repository:** [GitHub](https://github.com/Lokeshwar07-hub/billi-blogger)

---

## ✨ Features

- 🔐 **User Authentication** — User registration and login.
- ✍️ **Create Blogs** — Write and publish blog posts.
- 📝 **Edit Blogs** — Update existing blog content.
- 🗑️ **Delete Blogs** — Remove posts when they are no longer needed.
- 🖼️ **Image Uploads** — Integrate Cloudinary for image storage.
- 📚 **Blog Management** — Organize and manage blog posts.
- 🛡️ **Authentication Middleware** — Protect routes that require authentication.
- 🗄️ **Database Integration** — Store application data using MongoDB and Mongoose.
- 🌐 **Live Deployment** — Deployed using Render.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend web framework |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| EJS | Server-rendered templates |
| Cloudinary | Image storage and management |
| Render | Application deployment |

## 📸 Screenshots
<img width="2060" height="1470" alt="image" src="https://github.com/user-attachments/assets/b4e7e91d-3cc7-4658-af2f-5c1fa1e9d546" />
<img width="1906" height="1422" alt="image" src="https://github.com/user-attachments/assets/3a5ecc50-78bc-4b78-99e9-2479b440108a" />
<img width="2026" height="1460" alt="image" src="https://github.com/user-attachments/assets/fd17f5fc-530e-4467-8115-879851f441e7" />
<img width="2068" height="1474" alt="image" src="https://github.com/user-attachments/assets/07441065-30ba-4fb6-9d4c-e17fe1f62958" />


## 🚀 Getting Started

Follow these steps to run BilliBlogger locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- A MongoDB database, either local or through [MongoDB Atlas](https://www.mongodb.com/atlas)
- A [Cloudinary](https://cloudinary.com/) account if image uploads require it

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Lokeshwar07-hub/billi-blogger.git
cd billi-blogger
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure environment variables**

Create a `.env` file in the project root and add the variables required by your application.

Example placeholders:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Replace these examples with the actual variable names used in your source code. Configure any additional authentication or session secrets required by the application.

**4. Start the application**

Use the command defined in your `package.json`. For example, if your application uses `index.js` as its entry point:

```bash
node index.js
```

If a start script is configured, you can instead run:

```bash
npm start
```

**5. Open the application**

Visit `http://localhost:3000` or the local URL printed by your server.

## 📁 Project Structure

The following is an illustrative structure. Update it to match the actual repository.

```text
billi-blogger/
├── models/          # Database models
├── routes/          # Application routes
├── middlewares/     # Authentication and other middleware
├── views/           # EJS templates
├── public/          # Static assets
├── .env             # Local environment variables (not committed)
├── .gitignore
├── package.json
├── package-lock.json
└── index.js         # Application entry point
```

## 🔒 Environment & Security

- Keep database credentials, API keys, and session secrets in environment variables.
- Never commit your `.env` file or expose private credentials.
- Configure environment variables in your deployment provider separately from local development.
- Protect routes and validate user input wherever appropriate.

## 🌍 Deployment

BilliBlogger is deployed on Render.

To deploy your own instance:

1. Fork or clone this repository.
2. Configure the required environment variables in Render.
3. Connect the repository to a Render web service.
4. Configure the appropriate build and start commands.
5. Ensure the database and image-storage credentials are configured correctly.
6. Deploy and verify the application.

Refer to the [Render documentation](https://render.com/docs) for deployment instructions.

## 🎯 Learning Outcomes

This project helped me gain practical experience with:

- Building server-side applications using Node.js and Express.js.
- Implementing authentication and protected routes.
- Designing and interacting with MongoDB models using Mongoose.
- Rendering dynamic pages with EJS.
- Integrating third-party image storage using Cloudinary.
- Configuring environment variables and deploying a web application.

## 🤝 Contributing

Contributions, suggestions, and bug reports are welcome.

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Commit and push your changes.
5. Open a pull request.

## 📄 License

Add a license to this repository if you intend to distribute the project under an open-source license.

---

**Built with ❤️ by [Lokeshwar Sikarwar](https://github.com/Lokeshwar07-hub)**
