const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const blogRoutes = require("./routes/blogRoutes");
const commentRoutes = require("./routes/commentRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/blog", blogRoutes);
app.use("/api/comments", commentRoutes);

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/blogplatform")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

// Home Route
app.get("/", (req, res) => {
    res.send("Blog Platform API Running");
});

// Start Server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});