// src/controllers/productsController.js
const Product = require('../models/productModel');

exports.create = async (req, res) => {
  try {
    const id = await Product.createProduct(req.body);
    res.status(201).json({ id });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.list = async (req, res) => {
  const rows = await Product.getAllProducts();
  res.json(rows);
};

exports.get = async (req, res) => {
  const p = await Product.getProductById(req.params.id);
  if (!p) return res.status(404).json({ error: 'Not found' });
  res.json(p);
};

exports.update = async (req, res) => {
  await Product.updateProduct(req.params.id, req.body);
  res.json({ success: true });
};

exports.delete = async (req, res) => {
  await Product.deleteProduct(req.params.id);
  res.json({ success: true });
};