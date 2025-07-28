const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Import Routes
const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/productRoutes");

// ✅ Use Routes
app.use("/api", authRoutes); // /signup, /login
app.use("/api/products", productRoutes); // all product APIs

// ✅ Test route
app.get("/", (req, res) => {
  res.send("Hello from backend!");
});

// ✅ MongoDB connect
mongoose
  .connect("mongodb://127.0.0.1:27017/clothing-db", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
