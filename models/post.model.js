const { Model, DataTypes } = require("sequelize");
const sequelize = require("../config/database");

class Post extends Model {}

Post.init(
  {
    title: DataTypes.STRING,
    content: DataTypes.TEXT
  },
  {
    sequelize,
    modelName: "Post",
    paranoid: true
  }
);

module.exports = Post;
