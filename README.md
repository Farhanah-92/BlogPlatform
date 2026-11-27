# BlogPlatform

A full-stack **Blog Platform** built using **Node.js**, **Express.js**, **MongoDB**, and **JWT Authentication**, featuring complete blog CRUD operations and comment functionality.

## Features

- **User Authentication & Authorization:** Secure signup & login using JSON Web Tokens (JWT) and middleware protection.
- **Blog Management (CRUD):** Create, read, update, and delete blog posts.
- **Comment System:** View and add comments on blog posts.
- **Clean Frontend:** Responsive UI built with HTML, CSS, and JavaScript.

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT (JSON Web Tokens)

## Project Structure

```text
BlogPlatform/
├── middleware/       # Authentication & error-handling middleware
├── models/           # Mongoose schemas (User, Blog, Comment, etc.)
├── public/           # Static frontend files (HTML, CSS, JS)
├── routes/           # Express API routes (auth, blogs, comments)
├── server.js         # Entry point & server configuration
├── package.json      # Project dependencies and scripts
└── README.md         # Project documentation
