
const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

module.exports = sequelize.define("Rating", {
  rating: {
    type: DataTypes.INTEGER,
    validate: { min: 1, max: 5 }
  }
});
