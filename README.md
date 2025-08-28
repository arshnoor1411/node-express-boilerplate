# Express + PostgreSQL + TypeORM Boilerplate

A clean, scalable **Node.js backend boilerplate** using **Express.js**, **TypeORM**, and **PostgreSQL**.  
Includes a sample `User` entity, routes, controllers, and error handling middleware.  

---

## ⚙️ Installation

### 1. Clone the repo
```bash
git clone https://github.com/yourusername/express-typeorm-app.git
cd express-typeorm-app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment

Create a .env file in the project root (see .env.example):

```bash
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=expressdb
```

### 4. Run the server
``` bash
npm run dev
```

API Endpoints
Base URL
``` bash
http://localhost:5000/api
```

Users

1. GET /users → Get all users

2. POST /create-user → Create a new user

``` bash
Example Request (POST /create-user)
{
  "name": "John Doe",
  "email": "john@yopmail.com"
}
```

```bash
Example Response
{
  "id": 1,
  "name": "John Doe",
  "email": "john@yopmail.com",
  "createdAt": "2025-08-28T09:00:00.000Z",
  "updatedAt": "2025-08-28T09:00:00.000Z"
}
```

Tech Stack
1. Node.js + Express.js
2. PostgreSQL
3. TypeORM
4. dotenv
5. morgan
6. cors
