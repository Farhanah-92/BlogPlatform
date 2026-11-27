const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Comment = require("../models/Comment");

// Add Comment
router.post("/add", async (req, res) => {
    try {

        const { blogId, user, comment } = req.body;

        const newComment = new Comment({
            blogId: new mongoose.Types.ObjectId(blogId),
            user,
            comment
        });

        await newComment.save();

        res.status(201).json({
            message: "Comment Added Successfully",
            comment: newComment
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get Comments for a Blog
router.get("/:blogId", async (req, res) => {
    try {

        const comments = await Comment.find({
            blogId: new mongoose.Types.ObjectId(req.params.blogId)
        }).sort({ createdAt: 1 });

        res.status(200).json(comments);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;