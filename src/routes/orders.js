// src/routes/orders.js
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/ordersController');

router.post('/', ctrl.create);
router.get('/:id', ctrl.get);
router.delete('/:id', ctrl.delete);

module.exports = router;