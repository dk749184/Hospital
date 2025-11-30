const mysql = require("mysql2");
require("dotenv").config();

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '@#Deepak74',
  database: 'edoc'
});

db.connect((err) => {
  if (err) console.log("DB Connection Failed", err);
  else console.log("MySQL Connected");
});

module.exports = db;
