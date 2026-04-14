# 📝 React Todo App

A clean and responsive Todo application built using **React** and **Tailwind CSS**.  
This app allows users to manage daily tasks efficiently with features like adding, editing, deleting, and marking tasks as completed — all with persistent storage.

---

## 🚀 Features

- ➕ Add new tasks  
- ✏️ Edit existing tasks  
- 🗑️ Delete tasks  
- ✅ Mark tasks as completed  
- 👁️ Show/Hide completed tasks  
- 💾 Data saved in Local Storage (persists after refresh)  
- ⚡ Fast and smooth UI  

---

## 🛠️ Tech Stack

- ⚛️ React (useState, useEffect)
- 🎨 Tailwind CSS
- ⚡ Vite
- 🧠 JavaScript (ES6+)

---

## 📂 Project Structure
src/
│── components/
│ └── Navbar.jsx
│── App.jsx
│── main.jsx

## 🧠 How It Works

- Todos are stored in **localStorage**, so they remain even after refreshing the page.
- Each task contains:
  - `id` → Unique identifier (using `Date.now()`)
  - `todo` → Task text
  - `isCompleted` → Boolean status
- Users can toggle between viewing all tasks or only unfinished ones.

---

## ▶️ Getting Started

### 1️⃣ Clone the repository
git clone https://github.com/your-void-0019/TodoList-App.git

### 2️⃣ Navigate into the project
cd todo-app

### 3️⃣ Install dependencies
npm install

### 4️⃣ Run the development server
npm run dev

---

## 📸 Preview

> Add screenshots or a GIF of your app here

---

## 🌟 Future Improvements

- 🔍 Search functionality  
- 📊 Filter tasks (All / Active / Completed)  
- 🌙 Dark mode  
- ☁️ Backend integration (Firebase / Node.js)  

---

## 🤝 Contributing

Contributions are welcome!  
Feel free to fork this repo and submit a pull request.

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 🙌 Author

Made with ❤️ by **Rishabh Singh**