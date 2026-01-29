# Varta - Real-Time Chat Application 🛡️💬

Varta is a full-stack, real-time chat platform built with the MERN stack (MongoDB, Express, React, Node.js) and Socket.IO. It features safe, encrypted messaging, group chat capabilities, and a powerful administrative dashboard.

## ✨ Features

- **Real-Time Communication**: Instant message delivery using Socket.IO.
- **Admin Dashboard**: Manage user accounts and system status (for authorized admins).
- **Mobile First**: Fully responsive design that works beautifully on phones, tablets, and desktops.
- **Group Chats**: Create and manage group conversations with multiple participants.
- **Security**: 
    - End-to-end message encryption.
    - Secure user authentication with JWT and bcrypt.
    - Protected API routes and admin-only middleware.
- **Rich UI**: Modern, dark-themed interface using Lucide React icons.
- **Profile Management**: Upload and update profile pictures via Cloudinary.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)
- Cloudinary Account (for image uploads)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd varta-chat
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install

   # Install client dependencies
   cd client
   npm install
   cd ..
   ```

3. **Configure Environment Variables**
   Create a `.env` file in the `server/` directory:
   ```env
   PORT=5001
   MONGO_URI=your_mongodb_uri
   JWT_SECRET=your_secret_key
   CLOUDINARY_CLOUD_NAME=your_name
   CLOUDINARY_API_KEY=your_key
   CLOUDINARY_API_SECRET=your_secret
   ```

4. **Run the Application**
   ```bash
   # From the root directory
   npm run dev
   ```

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, Axios, Lucide React
- **Backend**: Node.js, Express, Socket.IO
- **Database**: MongoDB (Mongoose)
- **Media**: Cloudinary
- **Security**: AES Encryption, JWT

## 🛡️ Admin Access
To access the Admin Dashboard, ensure your user account has `isAdmin: true` set in the database. A red "Admin Dashboard" button will appear in the top navigation bar.

---
Built with ❤️ by Ishan Pradhan
