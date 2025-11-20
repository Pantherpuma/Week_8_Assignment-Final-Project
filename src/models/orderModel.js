// src/models/orderModel.js
const db = require('../db');

async function createOrder({ customer_name, customer_email, items }) {
  // items = [{product_id, quantity, price_at_order}]
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    const [orderRes] = await conn.execute(
      'INSERT INTO orders (customer_name, customer_email, total) VALUES (?, ?, ?)',
      [customer_name, customer_email, 0]
    );
    const orderId = orderRes.insertId;
    let total = 0;
    for (const it of items) {
      const lineTotal = Number(it.price_at_order) * Number(it.quantity);
      total += lineTotal;
      await conn.execute(
        'INSERT INTO order_items (order_id, product_id, quantity, price_at_order) VALUES (?, ?, ?, ?)',
        [orderId, it.product_id, it.quantity, it.price_at_order]
      );
    }
    await conn.execute('UPDATE orders SET total = ? WHERE id = ?', [total, orderId]);
    await conn.commit();
    return orderId;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

async function getOrderById(id) {
  const [orders] = await db.execute('SELECT * FROM orders WHERE id = ?', [id]);
  const order = orders[0];
  if (!order) return null;
  const [items] = await db.execute('SELECT oi.*, p.name FROM order_items oi JOIN products p ON p.id = oi.product_id WHERE oi.order_id = ?', [id]);
  order.items = items;
  return order;
}

async function deleteOrder(id) {
  await db.execute('DELETE FROM orders WHERE id = ?', [id]);
}

module.exports = { createOrder, getOrderById, deleteOrder };