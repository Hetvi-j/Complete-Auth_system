import {
  createBlog as createBlogModel,
  getAllBlogs as getAllBlogsModel,
  getBlogById,
  incrementViews,
  toggleLike,
  getMyBlogs as getMyBlogsModel,
  updateBlog as updateBlogModel,
  deleteBlog as deleteBlogModel
} from "../models/blog.model.js";

// ✅ Create Blog
export const createBlog = async (req, res) => {
  try {
    const { title, subtitle, content, category_id, read_time, thumbnail } = req.body;

    const blog = await createBlogModel({
      title,
      subtitle,
      content,
      category_id,
      read_time,
      thumbnail,
      author_id: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Blog created successfully",
      blog,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get All Blogs
export const getAllBlogs = async (req, res) => {
  try {
    const blogs = await getAllBlogsModel();

    res.json({ success: true, blogs });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get Single Blog + increment views
export const getSingleBlog = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid blog ID" });
    }

    const blog = await getBlogById(id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    await incrementViews(id);

    res.json({ success: true, blog });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Like / Unlike Blog
export const likeBlog = async (req, res) => {
  try {
    const result = await toggleLike(req.params.id, req.user.id);

    res.json({
      success: true,
      message: result, // liked / unliked
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get My Blogs
export const getMyBlogs = async (req, res) => {
  try {
    const blogs = await getMyBlogsModel(req.user.id);

    res.json({ success: true, blogs });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Update Blog
export const updateBlog = async (req, res) => {
  try {
    const blog = await getBlogById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    if (Number(blog.author_id) !== Number(req.user.id)) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (typeof req.body === "string") {
      if (!req.body.trim()) {
        return res.status(400).json({ success: false, message: "No update data provided" });
      }

      try {
        req.body = JSON.parse(req.body);
      } catch (parseError) {
        return res.status(400).json({ success: false, message: "Invalid JSON body" });
      }
    }

    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ success: false, message: "No update data provided" });
    }

    if ("title" in req.body && req.body.title == null) {
      return res.status(400).json({ success: false, message: "Title cannot be null" });
    }

    const updatedBlog = await updateBlogModel(req.params.id, req.body);

    res.json({ success: true, blog: updatedBlog });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Delete Blog
export const deleteBlog = async (req, res) => {
  try {
    const blog = await getBlogById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    if (Number(blog.author_id) !== Number(req.user.id)) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await deleteBlogModel(req.params.id);

    res.json({ success: true, message: "Blog deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};