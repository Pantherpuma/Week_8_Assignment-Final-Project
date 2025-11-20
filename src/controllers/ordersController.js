// src/controllers/ordersController.js
const Order = require('../models/orderModel');

exports.create = async (req, res) => {
  try {
    const id = await Order.createOrder(req.body);
    res.status(201).json({ id });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.get = async (req, res) => {
  const order = await Order.getOrderById(req.params.id);
  if (!order) return res.status(404).json({ error: 'Not found' });
  res.json(order);
};

exports.delete = async (req, res) => {
  await Order.deleteOrder(req.params.id);
  res.json({ success: true });
};