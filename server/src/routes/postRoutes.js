import express from "express";
import { Post } from "../models/Post.js";
import { protect } from "../middleware/authMiddleware.js";
import { validatePost } from "../validators/postValidators.js";

const router = express.Router();

// GET /api/posts?search=&page=&limit=
router.get("/", async (req, res) => {
  try {
    const { search = "", page = 1, limit = 10 } = req.query;

    const query = {};
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { username: { $regex: search, $options: "i" } }
      ];
    }

    const pageNum = Number(page) || 1;
    const limitNum = Number(limit) || 10;

    const [posts, total] = await Promise.all([
      Post.find(query)
        .sort({ createdAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum),
      Post.countDocuments(query)
    ]);

    res.json({
      message: "Posts fetched",
      details: {
        data: posts,
        page: pageNum,
        totalPages: Math.ceil(total / limitNum),
        total
      }
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", details: err.message });
  }
});

// GET /api/posts/:id
router.get("/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Post not found", details: null });
    }
    res.json({ message: "Post fetched", details: post });
  } catch (err) {
    res.status(500).json({ message: "Server error", details: err.message });
  }
});

// POST /api/posts (auth)
router.post("/", protect, async (req, res) => {
  try {
    const errors = validatePost(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Validation error", details: errors });
    }

    const { title, imageURL, content } = req.body;

    const post = await Post.create({
      title,
      imageURL,
      content,
      username: req.user.username,
      user: req.user._id
    });

    res.status(201).json({ message: "Post created", details: post });
  } catch (err) {
    res.status(500).json({ message: "Server error", details: err.message });
  }
});

// PUT /api/posts/:id (auth, owner)
router.put("/:id", protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found", details: null });
    }

    if (post.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to edit this post", details: null });
    }

    const errors = validatePost({
      title: req.body.title ?? post.title,
      imageURL: req.body.imageURL ?? post.imageURL,
      content: req.body.content ?? post.content
    });
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Validation error", details: errors });
    }

    post.title = req.body.title ?? post.title;
    post.imageURL = req.body.imageURL ?? post.imageURL;
    post.content = req.body.content ?? post.content;

    const updated = await post.save();

    res.json({ message: "Post updated", details: updated });
  } catch (err) {
    res.status(500).json({ message: "Server error", details: err.message });
  }
});

// DELETE /api/posts/:id (auth, owner)
router.delete("/:id", protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found", details: null });
    }

    if (post.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to delete this post", details: null });
    }

    await post.deleteOne();

    res.json({ message: "Post deleted", details: null });
  } catch (err) {
    res.status(500).json({ message: "Server error", details: err.message });
  }
});

export default router;
