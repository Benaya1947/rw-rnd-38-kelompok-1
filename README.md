# BNCC Internal Event Feedback System

A web-based application designed to collect and manage feedback from BNCC internal events. This system allows participants to submit event feedback and administrators to manage the submitted responses.

## Team Members

| Name                     | Role               | Responsibility          |
| ------------------------ | ------------------ | ----------------------- |
| Angelina Tiffany Widiya  | UI/UX Designer     | UI/UX Design            |
| Athar Sena               | Frontend Developer | Frontend Development    |
| Benaya Christandena Alfa | Backend Developer  | Backend API Development |

## Tech Stack

- **Frontend:** HTML, CSS, Vanilla JavaScript
- **Backend:** Node.js, Express.js
- **Data Storage:** JSON File

## Features

- Submit feedback for BNCC internal events.
- View all submitted feedback.
- Update feedback status (`open` / `resolved`).
- Delete submitted feedback.
- Submit event ratings from 1 to 5.
- Add optional comments to feedback.

## System Architecture

```text
Frontend (HTML) ↔ Backend (Express) ↔ JSON File
```

The frontend communicates with the Express backend through REST API endpoints. Feedback data is stored in a JSON file.

## Project Structure

```text
rw-rnd-38-kelompok-1/
│
├── public/
│   ├── index.html
│   ├── admin.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── feedback.js
│       └── admin.js
│
├── controllers/
│   └── feedbackController.js
│
├── routes/
│   └── feedbackRoutes.js
│
├── services/
│   └── feedbackService.js
│
├── data/
│   └── feedback.json
│
├── app.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/<USERNAME>/rw-rnd-38-kelompok-1.git
```

### 2. Navigate to the Project Directory

```bash
cd rw-rnd-38-kelompok-1
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Development Server

```bash
npm run dev
```

### 5. Open the Application

Visit the following URL in your browser:

```text
http://localhost:3000
```

## API Endpoints

| Method | Endpoint            | Description            |
| ------ | ------------------- | ---------------------- |
| GET    | `/api/feedback`     | Retrieve all feedback  |
| POST   | `/api/feedback`     | Submit new feedback    |
| PUT    | `/api/feedback/:id` | Update feedback status |
| DELETE | `/api/feedback/:id` | Delete feedback        |

## Screenshots

### Public Feedback Form

![Public Feedback Form](screenshots/index.png)

### Admin Panel

![Admin Panel](screenshots/admin.png)
