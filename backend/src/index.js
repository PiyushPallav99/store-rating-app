
const express = require("express");
const sequelize = require("./config/db");

const app = express();
app.use(express.json());

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/admin", require("./routes/admin.routes"));
app.use("/api/ratings", require("./routes/rating.routes"));

sequelize.sync().then(()=>{
  app.listen(5000, ()=>console.log("Server running on 5000"));
});
