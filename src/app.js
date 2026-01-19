const express = require("express");

const app = express();
app.use(express.json());

console.log("🔥 Server file loaded");

// SIMPLE TEST ROUTE
app.get("/test", (req, res) => {
  console.log("GET /test hit");
  res.send("Server is alive");
});

// CLASSIFY ROUTES
const classifyRoutes = require("./routes/classifyRoutes");
app.use("/api", classifyRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log("✅ Server running on port 3000");
});

// KEEP PROCESS ALIVE (debug safety)
setInterval(() => {}, 1000);
