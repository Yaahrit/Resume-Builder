# 🚀 AI-Powered Resume Builder

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Preact](https://img.shields.io/badge/Preact-673AB7?style=for-the-badge&logo=preact&logoColor=white)](https://preactjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![OpenAI/Gemini](https://img.shields.io/badge/AI-Gemini%20Flash-blue?style=for-the-badge&logo=google-gemini&logoColor=white)](https://deepmind.google/technologies/gemini/)

A professional, full-stack **AI-Powered Resume Builder** designed to simplify your job application process. Leverage the power of AI to analyze, generate, and refine your professional profile with a modern, responsive interface.

---

## ✨ Key Features

-   **🤖 AI-Driven Suggestions**: Integration with Google Gemini (OpenAI-compatible) for intelligent career advice and resume optimization.
-   **📄 PDF Parsing**: Automatically extract text from existing PDF resumes to populate your profile instantly.
-   **🖼️ Image Hosting**: Seamless profile picture uploads powered by **ImageKit**.
-   **🔐 Secure Authentication**: Robust user registration and login using **JWT** (JSON Web Tokens) and **Bcrypt** encryption.
-   **🎨 Modern Templates**: Beautiful, responsive resume designs built with **Tailwind CSS**.
-   **⚡ High Performance**: Built with **Preact** and **Vite** for a blazing-fast user experience.
-   **🛠️ Full State Management**: Predictable app state using **Redux Toolkit**.

---

## 🛠️ Technology Stack

### Frontend
-   **Framework**: [Preact](https://preactjs.com/) (Lightweight React alternative)
-   **Bundler**: [Vite](https://vitejs.dev/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **Icons**: [Lucide React](https://lucide.dev/)
-   **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/)
-   **Routing**: [React Router v7](https://reactrouter.com/)
-   **Notifications**: [React Hot Toast](https://react-hot-toast.com/)

### Backend
-   **Runtime**: [Node.js](https://nodejs.org/)
-   **Framework**: [Express.js](https://expressjs.com/)
-   **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
-   **Authentication**: JWT & Bcrypt
-   **FileUploads**: [Multer](https://github.com/expressjs/multer) & [ImageKit.io](https://imagekit.io/)
-   **AI Integration**: [OpenAI / Google Gemini API](https://ai.google.dev/)

---

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites
-   [Node.js](https://nodejs.org/) (LTS version recommended)
-   [MongoDB](https://www.mongodb.com/try/download/community) account or local installation
-   [ImageKit.io](https://imagekit.io/) account for image uploads
-   [Google Gemini API Key](https://ai.google.dev/)

### 1. Clone the Repository
```bash
git clone https://github.com/Yaahrit/Resume-Builder.git
cd Resume-Builder
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create a `.env` file in the `server` directory and add the following:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
IMAGEKIT_PRIVATE_KEY=your_private_key
IMAGEKIT_PUBLIC_KEY=your_public_key
IMAGEKIT_URL_ENDPOINT=your_url_endpoint
GEMINI_API_KEY=your_gemini_api_key
OPENAI_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai/
OPENAI_MODEL=gemini-2.5-flash
```

Start the server:
```bash
npm run server
```

### 3. Frontend Setup
```bash
cd ../client
npm install
```

Create a `.env` file in the `client` directory:
```env
VITE_BASE_URL=http://localhost:5000
```

Start the frontend:
```bash
npm run dev
```

---

## 📂 Project Structure

```text
Resume-Builder/
├── client/              # Frontend (Preact + Vite)
│   ├── src/
│   │   ├── app/        # Redux Store & Hooks
│   │   ├── components/ # Reusable UI Components
│   │   ├── pages/      # Specific Route Pages
│   │   └── config/     # Axios & API endpoints
├── server/              # Backend (Node + Express)
│   ├── config/         # DB & Cloudinary/ImageKit setup
│   ├── controllers/    # Business Logic
│   ├── models/         # Mongoose Schemas
│   ├── routes/         # API Endpoint Definitions
│   └── middleware/     # Auth & Error Handlers
└── README.md
```

---

## 📸 Screenshots

> [!TIP]
> Add your application screenshots here to showcase your beautiful UI!

| Dashboard | Resume Editor |
| :---: | :---: |
| ![Placeholder](https://placehold.co/600x400?text=Dashboard+View) | ![Placeholder](https://placehold.co/600x400?text=Editor+View) |

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

Distributed under the ISC License. See `LICENSE` for more information.

---

Proudly built with ❤️ by [Yaahrit](https://github.com/Yaahrit)
