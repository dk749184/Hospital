const db = require("../config/db");
const jwt = require("jsonwebtoken");

exports.login = (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM webuser WHERE email=?";
  db.query(sql, [email], (err, result) => {
    if (err) return res.status(500).json({ error: "DB error" });

    if (result.length === 0)
      return res.status(400).json({ error: "User not found" });

    let usertype = result[0].usertype;

    let token = jwt.sign(
      { email, usertype },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token, usertype });
  });
};
