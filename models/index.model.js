const sequelize = require("../config/database");

const User = require("./user.model");
const Post = require("./post.model");
const Comment = require("./comment.model");

User.hasMany(Post);
Post.belongsTo(User);

User.hasMany(Comment);
Comment.belongsTo(User);

Post.hasMany(Comment);
Comment.belongsTo(Post);

sequelize.sync({ alter: true });

module.exports = { User, Post, Comment };
