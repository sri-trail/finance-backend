const express = require("express");
const router = express.Router();
const db = require("../database");

router.get("/", (req, res) => {
  const { month } = req.query;

  if (!month) {
    return res.status(400).json({ error: "Month is required (YYYY-MM)" });
  }

  const likeMonth = `${month}%`;

  const result = {
    income: 0,
    expenses: 0,
    savings: 0,
    balance: 0
  };

  db.get(
    "SELECT SUM(amount) AS total FROM income WHERE date LIKE ?",
    [likeMonth],
    (err, incomeRow) => {
      if (err) return res.status(500).json(err);
      result.income = incomeRow.total || 0;

      db.get(
        "SELECT SUM(amount) AS total FROM expenses WHERE date LIKE ?",
        [likeMonth],
        (err, expenseRow) => {
          if (err) return res.status(500).json(err);
          result.expenses = expenseRow.total || 0;

          db.get(
            "SELECT SUM(amount) AS total FROM savings WHERE date LIKE ?",
            [likeMonth],
            (err, savingsRow) => {
              if (err) return res.status(500).json(err);
              result.savings = savingsRow.total || 0;

              result.balance = result.income - result.expenses;

              res.json(result);
            }
          );
        }
      );
    }
  );
});

module.exports = router;
