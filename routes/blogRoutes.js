const express = require("express");
const router = express.Router();
const Blog = require("../models/Blog");
const authMiddleware = require("../middleware/authMiddleware");
// Test Route
router.get("/test", (req, res) => {
  res.send("Blog Route Working");
});

// Create Blog
router.post("/create", authMiddleware, async (req, res) => {
  try {
    const { title, content, author } = req.body;

    const blog = new Blog({
      title,
      content,
      author
    });

    await blog.save();

    res.status(201).json({
      message: "Blog Created Successfully",
      blog
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Get All Blogs
router.get("/", async (req, res) => {
  try {
    const blogs = await Blog.find();
    res.json(blogs);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});
// Update Blog
router.put("/update/:id", authMiddleware, async (req, res) => {
  try {
    const { title, content, author } = req.body;

    const updatedBlog = await Blog.findByIdAndUpdate(
      req.params.id,
      { title, content, author },
      { new: true }
    );

    res.json({
      message: "Blog Updated Successfully",
      blog: updatedBlog
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Delete Blog
router.delete("/delete/:id", authMiddleware, async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);

    res.json({
      message: "Blog Deleted Successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});
module.exports = router;