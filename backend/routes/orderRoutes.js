const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

router.post('/add-to-cart', async (req, res) => {
  try {
    const { userId, productId, quantity, total } = req.body;

    if (!userId || !productId || !quantity || !total) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const newOrder = new Order({ userId, productId, quantity, total });
    await newOrder.save();

    res.status(201).json({ message: 'Order placed successfully', order: newOrder });
  } catch (err) {
    console.error('Error placing order:', err);
    res.status(500).json({ message: 'Something went wrong' });
  }
});

module.exports = router;