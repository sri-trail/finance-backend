const express = require("express");
const router = express.Router();
const db = require("../database");

// GET savings
router.get("/", (req, res) => {
  db.all("SELECT * FROM savings ORDER BY date DESC", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

// ADD savings
router.post("/", (req, res) => {
  const { source, amount, date } = req.body;

  db.run(
    "INSERT INTO savings (source, amount, date) VALUES (?, ?, ?)",
    [source, amount, date],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ id: this.lastID, source, amount, date });
    }
  );
});

// UPDATE savings
router.put("/:id", (req, res) => {
  const { source, amount, date } = req.body;

  db.run(
    "UPDATE savings SET source=?, amount=?, date=? WHERE id=?",
    [source, amount, date, req.params.id],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ success: true });
    }
  );
});

// DELETE savings
router.delete("/:id", (req, res) => {
  db.run(
    "DELETE FROM savings WHERE id=?",
    [req.params.id],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ success: true });
    }
  );
});

module.exports = router;
