const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
const db = new sqlite3.Database("./database.db");

app.use(cors());
app.use(express.json());
app.use(express.static("."));

// Cria tabela se não existir
db.run(`CREATE TABLE IF NOT EXISTS transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  description TEXT,
  amount REAL,
  type TEXT
)`);

// GET todas as transações
app.get("/transactions", (req, res) => {
  db.all("SELECT * FROM transactions", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// POST nova transação
app.post("/transactions", (req, res) => {
  const { description, amount, type } = req.body;
  db.run(
    "INSERT INTO transactions (description, amount, type) VALUES (?, ?, ?)",
    [description, amount, type],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    }
  );
});

// DELETE transação
app.delete("/transactions/:id", (req, res) => {
  db.run("DELETE FROM transactions WHERE id = ?", [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
