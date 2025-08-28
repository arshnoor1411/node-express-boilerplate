# Express + PostgreSQL + TypeORM Boilerplate

A clean, scalable Node.js backend boilerplate using Express.js, TypeORM, and PostgreSQL.
Includes a sample User entity, routes, controllers, and error handling middleware.

⚙️ Installation
1. Clone repo
`git clone https://github.com/yourusername/express-typeorm-app.git`
`cd express-typeorm-app`

2. Install dependencies
`npm install`

3. Configure environment

Create a .env file using .env.example

4. Run the server
`npm run dev`

🚀 API Endpoints
Base URL
`http://localhost:5000/api`

Users

1. GET /users → Get all users

2. POST /create-user → Create a new user

Example Request (POST /create-user)
{
  "name": "John Doe",
  "email": "john@example.com"
}

Example Response
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2025-08-28T09:00:00.000Z",
  "updatedAt": "2025-08-28T09:00:00.000Z"
}