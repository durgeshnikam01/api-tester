const express = require("express");
const router = express.Router();
const fs = require("fs");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const SECRET = "devsecret";

function readUsers() {
  return JSON.parse(fs.readFileSync("users.json"));
}

function saveUsers(data) {
  fs.writeFileSync("users.json", JSON.stringify(data));
}

// REGISTER
router.post("/register", async (req, res) => {
  const { email, password } = req.body;

  let users = readUsers();

  const userExist = users.find(u => u.email === email);
  if (userExist) return res.json({ msg: "User already exists" });

  const hash = await bcrypt.hash(password, 10);

  users.push({ email, password: hash });

  saveUsers(users);

  res.json({ msg: "Registered successfully" });
});

// LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  let users = readUsers();

  const user = users.find(u => u.email === email);
  if (!user) return res.json({ msg: "Invalid email" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.json({ msg: "Wrong password" });

  const token = jwt.sign({ email }, SECRET, { expiresIn: "1h" });

  res.json({ token });
});

module.exports = router;