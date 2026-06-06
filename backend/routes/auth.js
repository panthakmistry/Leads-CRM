const router = require("express").Router();
const jwt = require("jsonwebtoken");

// LOGIN
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username !== process.env.ADMIN_USERNAME) {
    return res.status(400).json("Invalid username");
  }

  if (password !== process.env.ADMIN_PASSWORD) {
    return res.status(400).json("Invalid password");
  }

  const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET);

  res.json({ token });
});

module.exports = router;