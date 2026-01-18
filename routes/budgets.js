const express = require("express");
const router = express.Router();
const db = require("../database");

// ------------------------------
// GET all category budgets
// ------------------------------
router.get("/", (req, res) => {
  db.all("SELECT * FROM category_budgets", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

// ------------------------------
// ADD or UPDATE a budget (UPSERT)
// ------------------------------
router.post("/", (req, res) => {
  const { category, amount } = req.body;

  if (!category || amount === undefined) {
    return res.status(400).json({
      error: "Category and amount are required",
    });
  }

  const sql = `
    INSERT INTO category_budgets (category, amount)
    VALUES (?, ?)
    ON CONFLICT(category)
    DO UPDATE SET amount = excluded.amount
  `;

  db.run(sql, [category, amount], function (err) {
    if (err) return res.status(500).json(err);
    res.json({ success: true });
  });
});

// ------------------------------
// DELETE a budget
// ------------------------------
router.delete("/:category", (req, res) => {
  db.run(
    "DELETE FROM category_budgets WHERE category = ?",
    [req.params.category],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ deleted: this.changes });
    }
  );
});

module.exports = router;
