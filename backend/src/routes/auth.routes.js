
const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

router.post("/register", async (req,res)=>{
  const { name,email,address,password } = req.body;
  const hash = await bcrypt.hash(password,10);
  await User.create({ name,email,address,password:hash });
  res.json({ message:"Registered" });
});

router.post("/login", async (req,res)=>{
  const user = await User.findOne({ where:{ email:req.body.email }});
  if(!user) return res.status(404).send("User not found");
  const ok = await bcrypt.compare(req.body.password,user.password);
  if(!ok) return res.status(401).send("Invalid password");
  const token = jwt.sign({ id:user.id, role:user.role },"SECRET");
  res.json({ token, role:user.role });
});

module.exports = router;
