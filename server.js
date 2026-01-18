const express = require("express");
const cors = require("cors");
require("dotenv").config();
require("./database");

const app = express();
const budgetRoutes = require("./routes/budgets");
app.use("/api/budgets", budgetRoutes);

app.set("etag", false);
app.use(cors());
app.use(express.json());

app.use("/api/income", require("./routes/income"));
app.use("/api/expenses", require("./routes/expenses"));
app.use("/api/savings", require("./routes/savings"));
app.use("/api/summary", require("./routes/summary"));


app.get("/", (req, res) => {
  res.send("Personal Finance App Backend Running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
