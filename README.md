# BNCC Internal Event Feedback System

## About the Project

BNCC Internal Event Feedback System is a web-based
application for collecting and managing feedback from
BNCC internal events.

## Team Members

| Name                     | Role               | Task                    |
| ------------------------ | ------------------ | ----------------------- |
| Angelina Tiffany Widiya  | UI/UX Designer     | UI/UX Design            |
| Athar Sena               | Frontend Developer | Frontend Development    |
| Benaya Christandena Alfa | Backend Developer  | Backend API Development |

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript
- Node.js
- Express.js
- JSON File Storage

## Features

- Submit event feedback
- View all submitted feedback
- Update feedback status
- Delete feedback
- Rating system (1-5)

## Architecture

Frontend (HTML) ↔ Backend (Express) ↔ Array/JSON File

## Project Structure

rw-rnd-38-kelompok-1/
│
├── public/
│ ├── index.html
│ ├── admin.html
│ ├── css/
│ │ └── style.css
│ └── js/
│ ├── feedback.js
│ └── admin.js
│
├── controllers/
│ └── feedbackController.js
│
├── routes/
│ └── feedbackRoutes.js
│
├── services/
│ └── feedbackService.js
│
├── data/
│ └── feedback.json
│
├── app.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md

## Installation and Setup

1. Clone this repository.
2. Install dependencies:

   npm install

3. Run the development server:

   npm run dev

4. Open http://localhost:3000

## Screenshots

### Public Feedback Form

![Feedback Form](screenshots/index.png)

### Admin Panel

![Admin Panel](screenshots/admin.png)
