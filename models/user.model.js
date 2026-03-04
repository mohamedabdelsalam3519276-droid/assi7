const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = sequelize.define("User", {
  name: {
    type: DataTypes.STRING,
    validate: {
      checkNameLength(value) {
        if (value.length <= 2) throw new Error("Name too short");
      }
    }
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    validate: { isEmail: true }
  },
  password: {
    type: DataTypes.STRING,
    validate: {
      checkPasswordLength(value) {
        if (value.length <= 6) throw new Error("Password too short");
      }
    }
  },
  role: {
    type: DataTypes.ENUM("user", "admin"),
    defaultValue: "user"
  }
});

module.exports = User;
