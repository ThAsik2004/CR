const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// 🔁 GET all products
router.get("/", async (req, res) => {
  try {
    const all = await Product.find();
    res.json(all);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// 📂 GET by category
router.get("/category/:cat", async (req, res) => {
  try {
    const category = req.params.cat;
    const items = await Product.find({ category });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Category fetch failed" });
  }
});

// 👁️ GET single product by ID
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// ➕ POST add new product
router.post("/", async (req, res) => {
  const { name, price, image, category } = req.body;
  try {
    const newProduct = new Product({ name, price, image, category });
    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(400).json({ error: "Add product failed" });
  }
});

// ❌ DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: "Delete failed" });
  }
});

// ✏️ PUT update
router.put("/:id", async (req, res) => {
  const { name, price, image, category } = req.body;
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      { name, price, image, category },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Update failed" });
  }
});

module.exports = router;
