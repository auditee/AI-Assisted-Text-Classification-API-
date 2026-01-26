# AI-Assisted Text Classification API 🤖📝

This project is a simple backend service that classifies user-provided text into predefined categories such as **Complaint, Query, Feedback, or Other** using an AI model.  
It is built using **Node.js, Express**, and integrates with an **AI API** for intelligent text classification.

---

## 🚀 About Me

[![linkedin](https://img.shields.io/badge/linkedin-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/auditeeasc)  
[![github](https://img.shields.io/badge/github-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/auditee)

---

## Project Structure 🗂️

```text
ai-text-classifier/
│
├── src/
│   ├── controllers/
│   │   └── classifyController.js
│   │
│   ├── routes/
│   │   └── classifyRoutes.js
│   │
│   ├── services/
│   │   └── aiService.js
│   │
│   └── app.js
│
├── .env
├── package.json
└── README.md
```

This structure ensures **clean separation of concerns** between routing, controller logic, and AI service logic.

---

## Installation 🛠️

1. Clone the repository:
   ```sh
   git clone https://github.com/your-username/ai-text-classifier
   ```

2. Navigate to the project directory:
   ```sh
   cd ai-text-classifier
   ```

3. Install dependencies:
   ```sh
   npm install
   ```

4. Create a `.env` file in the root directory and add:
   ```env
   PORT=3000
   OPENAI_API_KEY=your_api_key_here
   ```

---

## Running the Project 🚀

Start the server using:
```sh
node src/app.js
```

The server will run on:
```
http://localhost:3000
```

---

## API Endpoints 🌐

### Classify Text 🧠

- **URL:** `/classify`
- **Method:** `POST`
- **Description:** Classifies input text into Complaint, Query, Feedback, or Other.

#### Request Body
```json
{
  "text": "The application crashes when I try to login"
}
```

#### Response
```json
{
  "category": "Complaint",
  "confidence": 0.85
}
```

---

## Code Snippet 📄

```javascript
const express = require("express");
const { classifyText } = require("../controllers/classifyController");

const router = express.Router();

router.post("/", classifyText);

module.exports = router;
```

---

## How AI Is Used 🤖

The application sends user-provided text to an AI model using a prompt that instructs the model to classify the text into one of the predefined categories.  
If the AI does not return a confidence score, a **custom confidence mapping** is applied based on the returned category.

---

## Error Handling ⚠️

- Returns `400 Bad Request` if input text is missing  
- Returns `500 Internal Server Error` if AI processing fails  

Minimal error handling is implemented as per assignment requirements.

---

## Dependencies 📦

- [`express`](https://expressjs.com/) – Web framework for Node.js  
- [`dotenv`](https://www.npmjs.com/package/dotenv) – Environment variable management  
- [`axios`](https://www.npmjs.com/package/axios) – HTTP client for AI API calls  

---

## License 📄

This project is licensed under the **ISC License**.

