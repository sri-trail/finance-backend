const express = require("express");
const router = express.Router();
const db = require("../database");

// GET expenses
router.get("/", (req, res) => {
  db.all("SELECT * FROM expenses ORDER BY date DESC", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

// ADD expense
router.post("/", (req, res) => {
  const { source, category, amount, date } = req.body;

  db.run(
    "INSERT INTO expenses (source, category, amount, date) VALUES (?, ?, ?, ?)",
    [source, category, amount, date],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ id: this.lastID });
    }
  );
});

// UPDATE expense
router.put("/:id", (req, res) => {
  const { source, category, amount, date } = req.body;

  db.run(
    "UPDATE expenses SET source=?, category=?, amount=?, date=? WHERE id=?",
    [source, category, amount, date, req.params.id],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ success: true });
    }
  );
});

// DELETE expense
router.delete("/:id", (req, res) => {
  db.run(
    "DELETE FROM expenses WHERE id = ?",
    [req.params.id],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ success: true });
    }
  );
});

module.exports = router;
