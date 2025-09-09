# ![FileWhisper](/client/public/logo.svg)
# File Whisper

**AI-Powered Document Chat Dashboard**  
Interact with your own PDF and DOCX files using natural language - powered by Gemini API.

---

## 📌 Overview

FileWhisper is a full-stack web application that allows users to upload documents and chat with their contents using AI. Designed for real-world deployment, it combines secure authentication, persistent file storage, and animated chat responses to deliver a seamless experience for students, researchers, and professionals.

---

## 🛠️ Tech Stack

### Frontend
- **React.js** – Component-based UI
- **Tailwind CSS** – Utility-first styling
- **Vercel** – Frontend hosting

### Backend
- **Node.js + Express** – RESTful API
- **MongoDB** – Persistent file storage
- **JWT + Google OAuth** – Secure authentication
- **Gemini 1.5 Flash API** – AI-powered document Q&A
- **Render** – Backend hosting

---

## 🔐 Authentication

- Manual signup/login with JWT
- Google OAuth integration for direct login
- Session persistence via localStorage

---

## 📄 Features

- Upload and parse **PDF/DOCX** files
- Chat with document content using Gemini API
- Upload progress bar and error feedback
- Persistent file storage per user
- Greeting detection for casual inputs (e.g. “hi”, “hello”)

---

## ⚙️ How It Works

1. User logs in via JWT or Google OAuth
2. Uploads a document (PDF or DOCX)
3. Backend parses and stores the file
4. User asks a question → prompt sent to Gemini API
5. AI responds with structured, animated output
6. User can delete files or upload new ones anytime

---

## 🎯 Why I Built This

FileWhisper was built to explore the intersection of AI, UX, and practical document interaction. I wanted to create a tool that feels like ChatGPT but works with your own files. This project challenged me to integrate Gemini API, handle real-world file parsing, and build a polished dashboard with persistent storage and animated feedback. It reflects my passion for deployable AI tools and clean product design.

---

## 🚀 Live Demo

👉 [Visit FileWhisper](https://www.filewhisper.gleeze.com/)

---

## 📷 Screenshots

![Upload & Chat Interface](/client/public/Screenshot1.png)  
![Upload & Chat Interface](/client/public/Screenshot2.png)  
![Upload & Chat Interface](/client/public/Screenshot3.png)  

---

## 📄 License

Licensed under the **GNU AGPL v3**  
© 2025 Vishal Vishwas

---
