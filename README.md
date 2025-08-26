# SQL-Chatbot: Chat with Your MySQL Database

Welcome to SQL-Chatbot! This is a powerful and user-friendly web application that allows you to connect to your local MySQL database and ask questions in plain English. The app uses the OpenAI API to translate your questions into SQL queries, runs them against your database, and gives you the answer back in a conversational format.

This project is perfect for developers who want a quick way to query their data without writing SQL, and for new coders looking to learn how a modern web application with a React frontend and a FastAPI backend works.


## Core Features

#### Frontend (What you see and interact with)
-   **Sleek & Modern UI**: A professional, neon-themed dark mode interface built with React.
-   **Connection Manager**: Easily save and switch between multiple MySQL database connections.
-   **Interactive Chat**: A beautiful chat window to ask questions and see results.
-   **SQL Query Toggle**: For every answer, you can toggle a view to see the exact SQL query that was generated and executed.
-   **Database Visualizer ("DB Flow")**: A clean view to inspect the tables and schemas of your currently connected database.

#### Backend (The engine running behind the scenes)
-   **High-Performance API**: Built with FastAPI for speed and reliability.
-   **AI-Powered Language Processing**: Uses LangChain and the OpenAI API to intelligently convert natural language into precise SQL.
-   **Secure API Key Management**: Uses a `.env` file to keep your secret OpenAI API key safe and out of the code.
-   **Simple Database**: Connection details are stored in a straightforward `connections.json` file.

## Tech Stack

-   **Frontend**: React.js
-   **Backend**: Python with FastAPI
-   **AI / Language Model**: LangChain with OpenAI
-   **Database**: MySQL

---

## How to Run This Project: A Step-by-Step Guide

To get this application running on your local machine, you will set up the backend first, and then the frontend.

### Step 0: Prerequisites (What you need first)

1.  **Git**: To clone this project from your repository.
2.  **Python**: Version 3.8 or newer.
3.  **Node.js & npm**: To run the React frontend.
4.  **A local MySQL Database**: You need a running MySQL server with a database you can connect to (e.g., using MySQL Workbench, Docker, etc.).

### Step 1: Clone the Project

Open your terminal or command prompt and run the following command to download the project files:

```bash
git clone <your-repository-url>
cd sql-chatbot
```

### Step 2: Set Up the Backend Server

The backend is the brain of our application. Let's get it running.

#### Navigate to the Backend Folder

```bash
cd backend
```

#### Create a Python Virtual Environment

This keeps the project's packages separate from your system's Python.

```bash
# For macOS/Linux
python3 -m venv venv
source venv/bin/activate

# For Windows
python -m venv venv
.\venv\Scripts\activate
```

#### Install Python Packages

This command installs FastAPI, LangChain, and all other required libraries.

```bash
pip install -r requirements.txt
```

#### Create Your .env File for the API Key

This is a very important step to keep your API key secret!

Create a new file in the backend folder and name it exactly `.env`.

Open this file and add the following line, replacing the placeholder with your real OpenAI API key:

```env
OPENAI_API_KEY="sk-YourActualApiKeyGoesHere"
```

### Step 3: Set Up the Frontend Application

The frontend is the user interface you see in the browser.

#### Open a NEW Terminal

> Important: Keep your first terminal open and running for the backend. Open a second, separate terminal window for the frontend.

#### Navigate to the Frontend Folder

In your new terminal, go to the project's root and then into the frontend folder.

```bash
cd path/to/your/sql-chatbot/frontend
```

#### Install Node Packages

This command installs React and all its dependencies.

```bash
npm install
```

### Step 4: Run the Application!

Now it's time to start both servers.

#### Start the Backend Server

In your first terminal (the one in the `backend` folder), run:

```bash
uvicorn main:app --reload
```

You should see a message indicating the server is running at [http://127.0.0.1:8000](http://127.0.0.1:8000).

#### Start the Frontend Server

In your second terminal (the one in the `frontend` folder), run:

```bash
npm start
```

This will automatically open a new tab in your web browser at [http://localhost:3000](http://localhost:3000).
