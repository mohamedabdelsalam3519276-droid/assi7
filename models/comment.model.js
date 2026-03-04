const { Model, DataTypes } = require("sequelize");
const sequelize = require("../config/database");

class Comment extends Model {}

Comment.init(
  {
    content: DataTypes.TEXT
  },
  {
    sequelize,
    modelName: "Comment"
  }
);

module.exports = Comment;
