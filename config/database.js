const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "assignment7", 
  "root",             
  "",                 
  {
    host: "127.0.0.1",
    dialect: "mysql",
    port: 3306
  }
);

module.exports = sequelize;