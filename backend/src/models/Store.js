
const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

module.exports = sequelize.define("Store", {
  name: DataTypes.STRING,
  email: DataTypes.STRING,
  address: DataTypes.STRING
});
