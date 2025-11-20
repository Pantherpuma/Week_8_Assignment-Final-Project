// src/models/productModel.js
const db = require('../db');

async function createProduct({ name, description, price, sku }) {
  const [result] = await db.execute(
    'INSERT INTO products (name, description, price, sku) VALUES (?, ?, ?, ?)',
    [name, description, price, sku]
  );
  return result.insertId;
}

async function getAllProducts() {
  const [rows] = await db.execute('SELECT * FROM products');
  return rows;
}

async function getProductById(id) {
  const [rows] = await db.execute('SELECT * FROM products WHERE id = ?', [id]);
  return rows[0];
}

async function updateProduct(id, data) {
  const fields = [];
  const values = [];
  for (const key of ['name','description','price','sku']) {
    if (data[key] !== undefined) { fields.push(`${key} = ?`); values.push(data[key]); }
  }
  if (fields.length === 0) return;
  values.push(id);
  const sql = `UPDATE products SET ${fields.join(', ')} WHERE id = ?`;
  await db.execute(sql, values);
}

async function deleteProduct(id) {
  await db.execute('DELETE FROM products WHERE id = ?', [id]);
}

module.exports = { createProduct, getAllProducts, getProductById, updateProduct, deleteProduct };