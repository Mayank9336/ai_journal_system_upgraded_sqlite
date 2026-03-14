
const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const journalRoutes = require("./routes/journal");

const app = express();
app.use(cors());
app.use(express.json());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use(limiter);

app.use("/api/journal", journalRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
