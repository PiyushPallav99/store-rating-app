
const router = require("express").Router();
const Rating = require("../models/Rating");

router.post("/", async (req,res)=>{
  const { userId, storeId, rating } = req.body;
  await Rating.create({ userId, storeId, rating });
  res.json({ message:"Rating submitted" });
});

module.exports = router;
