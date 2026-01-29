
const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

module.exports = sequelize.define("User", {
  name: { type: DataTypes.STRING(60), allowNull: false },
  email: { type: DataTypes.STRING, unique: true },
  address: { type: DataTypes.STRING(400) },
  password: DataTypes.STRING,
  role: {
    type: DataTypes.ENUM("ADMIN", "USER", "OWNER"),
    defaultValue: "USER"
  }
});
