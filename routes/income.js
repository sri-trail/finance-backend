const express = require("express");
const router = express.Router();
const db = require("../database");

// GET income
router.get("/", (req, res) => {
  db.all("SELECT * FROM income ORDER BY date DESC", [], (err, rows) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json(rows);
  });
});

// ADD income
router.post("/", (req, res) => {
  const { source, amount, date } = req.body;

  db.run(
    "INSERT INTO income (source, amount, date) VALUES (?, ?, ?)",
    [source, amount, date],
    function (err) {
      if (err) {
        return res.status(500).json(err);
      }
      res.json({
        id: this.lastID,
        source,
        amount,
        date
      });
    }
  );
});
// UPDATE income by id
router.put("/:id", (req, res) => {
  const { source, amount, date } = req.body;
  db.run(
    "UPDATE income SET source = ?, amount = ?, date = ? WHERE id = ?",
    [source, amount, date, req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json(err);
      }
      res.json({ success: true });
    }
  );
});

// DELETE income by id
router.delete("/:id", (req, res) => {
  db.run(
    "DELETE FROM income WHERE id = ?",
    [req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json(err);
      }
      res.json({ success: true });
    }
  );
});


module.exports = router;
