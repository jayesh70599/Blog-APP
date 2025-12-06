# 📝 Full-Stack Blog Application (MERN)

A fully-featured blog platform built using the **MERN stack**, with authentication, CRUD operations, validation, and a clean modern UI.

This project fulfills all required features from the assignment including pagination, protected routes, validation, seed script, and sample API requests.

---

## 🎥 Demo

Below is a Link to a Youtube Video demonstrating the key user flow — browsing posts, logging in, opening a post, and editing it:

Link - https://youtu.be/XClf94l6nOk

---

## 🚀 Features

### 🔐 Authentication
- Register & login users  
- Secure password hashing (bcrypt)  
- JWT authentication  
- Persistent login via localStorage  

### 📝 Blog Posts (CRUD)
- Create post  
- Read post list (with pagination & search)  
- Read single post  
- Update post (owner only)  
- Delete post (owner only)  

### 🔎 Additional Features
- Search by title or username  
- Paginated feed  
- My Posts page  
- Client & server-side validation  
- Clean UI with custom CSS  
- Toast notifications  
- Confirmation dialog  

---

## 📂 Project Structure

```
project/
  server/
    src/
      models/
      routes/
      middleware/
      validators/
      utils/
      config/
      index.js
    seed.js
    .env.example
    package.json

  client/
    src/
      components/
      pages/
      context/
      api/
      styles.css
      App.jsx
      main.jsx
    .env.example
    package.json

  demo.gif
  README.md
```

---

## ⚙️ Backend Setup (Node.js + Express + MongoDB)

### 📌 Install

```bash
cd server
npm install
```

### 📌 Create `.env` (based on `.env.example`)

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/blogdb
JWT_SECRET=your_jwt_secret_here
CLIENT_URL=http://localhost:5173
```

### 📌 Run Backend

```bash
npm run dev
```

---

## 🌱 Seed Script (Optional)

Seeds sample users + posts.

```bash
npm run seed
```

Seeded login credentials:

- demoUser / password123  
- writerOne / password123  

---

## 🖥️ Frontend Setup (React + Vite)

### 📌 Install

```bash
cd client
npm install
```

### 📌 Create `.env`

```
VITE_API_URL=http://localhost:5000
```

### 📌 Run Frontend

```bash
npm run dev
```

App runs at:  
👉 http://localhost:5173

---

## 📡 API Endpoints

### 🔐 Auth Routes

**Register**  
`POST /api/auth/register`

**Login**  
`POST /api/auth/login`

---

### 📝 Post Routes

**Get all posts**  
`GET /api/posts?page=1&limit=5&search=query`

**Get post by ID**  
`GET /api/posts/:id`

**Create post (auth)**  
`POST /api/posts`

**Update post (owner only)**  
`PUT /api/posts/:id`

**Delete post (owner only)**  
`DELETE /api/posts/:id`

---

## 🧪 Sample API Requests (curl)

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"jay","email":"jay@example.com","password":"123456"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"emailOrUsername":"demoUser","password":"password123"}'
```

### Create Post
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"title":"Hello","content":"This is content...","imageURL":""}'
```

### Update Post
```bash
curl -X PUT http://localhost:5000/api/posts/<POST_ID> \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated"}'
```

### Delete Post
```bash
curl -X DELETE http://localhost:5000/api/posts/<POST_ID> \
  -H "Authorization: Bearer <TOKEN>"
```

---

## 🛡️ Validation Error Shape

```json
{
  "message": "Validation error",
  "details": {
    "title": "Title must be 5–120 chars",
    "content": "Content must be at least 50 chars"
  }
}
```

Unauthorized:

```json
{ "message": "Not authorized", "details": null }
```

---

## 🎯 Conclusion

This project includes ALL required features:

✔ Full MERN stack  
✔ Authentication & CRUD  
✔ Pagination + search  
✔ Field validation  
✔ Owner protections  
✔ Seed script  
✔ Sample requests  
✔ Demo GIF  
✔ Clean UI/UX  

---

If you want separate **screenshots**, **light mode version**, or **PDF documentation**, just ask!
