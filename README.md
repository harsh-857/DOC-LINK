# Nabha Telemedicine

A comprehensive telemedicine platform connecting patients and doctors via video consultations, live chat, and digital prescriptions.

![Nabha Telemedicine](https://via.placeholder.com/800x400?text=Nabha+Telemedicine+Banner)

## 🚀 Features

-   **Authentication**: Secure Register/Login for Patients and Doctors (JWT-based).
-   **Role-Based Dashboards**:
    -   **Patients**: Browse doctors, book appointments, view prescriptions.
    -   **Doctors**: View schedule, manage appointments, issue prescriptions.
-   **Video Consultations**: high-quality peer-to-peer video calls using WebRTC (`simple-peer`).
-   **Real-time Chat**: Live messaging within the consultation room.
-   **Digital Prescriptions**: Doctors can issue prescriptions instantly during calls.

## 🛠 Tech Stack

-   **Frontend**: React (Vite), Tailwind CSS
-   **Backend**: Node.js, Express
-   **Database**: MongoDB
-   **Real-time**: Socket.io, Simple-Peer (WebRTC)

## 📦 Installation

### Prerequisites
-   Node.js (v14+)
-   MongoDB (Running locally or Atlas URI)

### 1. Clone & Setup Backend
```bash
cd server
npm install
# Create .env file
# PORT=5000
# MONGO_URI=mongodb://localhost:27017/nabha-telemedicine
# JWT_SECRET=your_secret
node index.js
```

### 2. Setup Frontend
```bash
cd client
npm install
npm run dev
```

### 3. Usage
-   Open `http://localhost:5173`
-   Register a **Doctor** account.
-   Register a **Patient** account (in a separate window/incognito).
-   Book an appointment and join the call!

## 🛡️ License
MIT
