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
- Filter and manage feedback through the Admin Panel.

## System Architecture

```text
Frontend (HTML, CSS, JavaScript)
                ↕
        Backend (Express.js)
                ↕
        JSON File Storage
```

The frontend communicates with the Express backend through REST API endpoints. Feedback data is stored in a JSON file and remains available after the server is restarted.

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
│       ├── config.js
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

### Prerequisites

- Node.js
- npm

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

Visit the following URLs in your browser:

**Public Feedback Form**

```text
http://localhost:3000/
```

**Admin Panel**

```text
http://localhost:3000/admin.html
```

## API Endpoints

| Method | Endpoint            | Description            |
| ------ | ------------------- | ---------------------- |
| GET    | `/api/feedback`     | Retrieve all feedback  |
| POST   | `/api/feedback`     | Submit new feedback    |
| PUT    | `/api/feedback/:id` | Update feedback status |
| DELETE | `/api/feedback/:id` | Delete feedback        |

## API Documentation

### 1. Get All Feedback

**Endpoint:** `GET /api/feedback`

Retrieves all submitted feedback.

**Success Response: `200 OK`**

```json
[
  {
    "id": "generated-uuid",
    "name": "Benaya",
    "eventName": "BNCC Web Development Workshop",
    "rating": 5,
    "comment": "Materinya sangat menarik!",
    "status": "open"
  }
]
```

### 2. Create Feedback

**Endpoint:** `POST /api/feedback`

**Request Body:**

```json
{
  "name": "Benaya",
  "eventName": "BNCC Web Development Workshop",
  "rating": 5,
  "comment": "Materinya sangat menarik!"
}
```

**Success Response: `201 Created`**

```json
{
  "message": "Feedback created successfully.",
  "data": {
    "id": "generated-uuid",
    "name": "Benaya",
    "eventName": "BNCC Web Development Workshop",
    "rating": 5,
    "comment": "Materinya sangat menarik!",
    "status": "open"
  }
}
```

The `id` is generated automatically, and the default status is `open`.

### 3. Update Feedback

**Endpoint:** `PUT /api/feedback/:id`

Updates the status of an existing feedback entry.

**Request Body:**

```json
{
  "status": "resolved"
}
```

**Success Response: `200 OK`**

Returns the updated feedback inside the `data` property.

### 4. Delete Feedback

**Endpoint:** `DELETE /api/feedback/:id`

Deletes feedback based on its ID.

**Success Response: `200 OK`**

Returns a success message and the deleted feedback inside the `data` property.

### Error Responses

| Status Code | Description             |
| ----------- | ----------------------- |
| 400         | Invalid input or status |
| 404         | Feedback not found      |
| 500         | Internal server error   |

### Validation Rules

The API validates incoming feedback data with the following rules:

**Create Feedback (POST)**

- Name is required and cannot be empty.
- Event name is required and cannot be empty.
- Rating must be an integer between 1 and 5.
- Comment is optional and must be a string if provided.
- New feedback automatically receives the `open` status.

**Update Feedback (PUT)**

- Status must be either `open` or `resolved`.
- The feedback ID must exist.

**Error Handling**

- `400 Bad Request`: Invalid input or status.
- `404 Not Found`: Feedback with the specified ID does not exist.
- `500 Internal Server Error`: Server-side error.

## Data Storage

Feedback data is stored in `data/feedback.json`.

The application uses JSON File Storage to persist feedback data, allowing submitted feedback to remain available even after the server is restarted.

## Seed Data

The project includes six initial sample feedback entries in `data/feedback.json`.

The seed data contains different:

- Participant names.
- Event names.
- Ratings (1–5).
- Feedback comments.
- Feedback statuses (`open` and `resolved`).

This allows users to explore the Admin Panel immediately after running the application.

To reset the application data, replace the contents of `data/feedback.json` with an empty array:

```json
[]
```

## Screenshots

### Public Feedback Form

![Public Feedback Form](screenshots/index.png)

### Admin Panel

![Admin Panel](screenshots/admin.png)
