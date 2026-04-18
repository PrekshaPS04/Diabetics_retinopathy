# 🩺 Retinal Disease Detection System

## 📌 Overview

This project is a **Retinal Disease Detection System** that uses a Deep Learning model to analyze retinal images and predict possible eye diseases.
It integrates a **Flask backend** with a **modern frontend interface** to provide a user-friendly experience.

---

## 🚀 Features

* Upload retinal images for analysis
* Deep Learning-based prediction (TensorFlow/Keras)
* Interactive frontend UI
* REST API using Flask
* Cross-Origin support using CORS

---

## 🛠️ Tech Stack

### 🔹 Backend

* Python
* Flask
* TensorFlow / Keras
* NumPy
* PIL (Image Processing)

### 🔹 Frontend

* HTML, CSS
* JavaScript
* Vite (Port 5173)

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone <your-repo-link>
cd DR_Project
```

---

### 2️⃣ Setup Virtual Environment

```bash
python -m venv venv
venv\Scripts\activate
```

---

### 3️⃣ Install Dependencies

```bash
pip install -r requirements.txt
```

---

### 4️⃣ Add Model File

Place your trained model file:

```bash
model.h5
```

inside the root directory.

---

## ▶️ Running the Project

### 🔹 Run Backend (Flask)

```bash
python app.py
```

Backend will run on:

```
http://127.0.0.1:5000
```

---

### 🔹 Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

## 🔗 How It Works

1. User uploads a retinal image
2. Frontend sends the image to Flask API
3. Backend processes image using the trained model
4. Prediction result is returned and displayed

---

## ⚠️ Notes

* Ensure `model.h5` is present, otherwise predictions will not work
* Backend must be running before using frontend
* CORS is enabled for frontend-backend communication
