const mysql = require("mysql2");

// create connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "T@run123",
  database: "mytodo",
  port: 3306,
});


db.connect((err) => {
  if (err) {
    console.error("❌ MySQL Connection Error:", err.message);
  } else {
    console.log("✅ MySQL Connected Successfully");
  }
});

module.exports = db;

