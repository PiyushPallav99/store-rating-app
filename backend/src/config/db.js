
const { Sequelize } = require("sequelize");

module.exports = new Sequelize("store_rating_db", "postgres", "password", {
  host: "localhost",
  dialect: "postgres"
});
