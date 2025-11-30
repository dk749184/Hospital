const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// LOGIN API
router.post("/login", authController.login);

// TEST API
router.get("/test", (req, res) => {
  res.json({ message: "API working" });
});

module.exports = router;
