
const router = require("express").Router();
const User = require("../models/User");
const Store = require("../models/Store");
const Rating = require("../models/Rating");

router.get("/dashboard", async (req,res)=>{
  res.json({
    users: await User.count(),
    stores: await Store.count(),
    ratings: await Rating.count()
  });
});

module.exports = router;
