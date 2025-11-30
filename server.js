const express = require("express");
const cors = require("cors");
const app = express();
require("dotenv").config();

app.use(cors());
app.use(express.json());

// ROUTES
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

// START SERVER
// app.listen(process.env.PORT, () =>
//   console.log("Server running on http://localhost:" + process.env.PORT)
// );
app.listen(process.env.PORT, () => {
  console.log("Server running on http://localhost:" + process.env.PORT);
});

