
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());


app.get("/view", (req, res) => {
  const sql = "SELECT * FROM todos";
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});


app.post("/add", (req, res) => {
  const { title, description } = req.body;
  const sql = "INSERT INTO todos (title, description) VALUES (?, ?)";
  db.query(sql, [title, description], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Todo added" });
  });
});

app.put("/update/:id", (req, res) => {
  const { id } = req.params;
  const { title, description, is_completed } = req.body;

  const sql = `
    UPDATE todos 
    SET title = ?, description = ?, is_completed = ?
    WHERE id = ?
  `;

  db.query(sql, [title, description, is_completed, id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Todo updated" });
  });
});


app.delete("/todos/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM todos WHERE id = ?";

  db.query(sql, [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Todo deleted" });
  });
});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});
