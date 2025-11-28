const express = require("express");
require("dotenv").config();
const todoRoutes = require("./routes/todoRoutes");
const { connect } = require("./db");
const cors = require("cors");

const app = express();
app.use(express.json());

app.use(cors());
app.use("/todos", todoRoutes);

app.get("/", (req, res) => res.json({ ok: true }));

app.use((err, req, res, next) => {
  console.error("Unhandled error", err);
  res.status(500).json({ message: "Internal server error" });
});

const port = process.env.PORT || 3000;

async function start() {
  try {
    await connect();
    app.listen(port, () => console.log(`Server listening on port ${port}`));
  } catch (err) {
    console.error("Failed to start", err);
    process.exit(1);
  }
}

start();
