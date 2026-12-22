const express = require("express");
const path = require("path");

const feedbackRoutes = require("./routes/feedbackRoutes");

const app = express();

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.use("/api/feedback", feedbackRoutes);

app.get("/api/health", (req, res) => {
  res.status(200).json({
    message: "BNCC Feedback API is running.",
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
