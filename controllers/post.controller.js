const { Post, User, Comment } = require("../models/index.model");

exports.createPost = async (req, res) => {
  await Post.create(req.body);
  res.json({ message: "Post created successfully" });
};

exports.deletePost = async (req, res) => {
  const post = await Post.findByPk(req.params.id);
  if (!post) return res.json({ message: "Post not found" });

  if (post.UserId != req.body.userId)
    return res.json({ message: "Not authorized" });

  await post.destroy();
  res.json({ message: "Post deleted" });
};

exports.postDetails = async (req, res) => {
  const posts = await Post.findAll({
    attributes: ["id", "title"],
    include: [
      { model: User, attributes: ["id", "name"] },
      { model: Comment, attributes: ["id", "content"] }
    ]
  });
  res.json(posts);
};

exports.commentCount = async (req, res) => {
  const posts = await Post.findAll({
    attributes: ["id", "title"],
    include: [{ model: Comment, attributes: [] }],
    group: ["Post.id"],
    raw: true
  });
  res.json(posts);
};
