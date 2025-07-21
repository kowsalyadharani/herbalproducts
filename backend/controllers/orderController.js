const Order = require('../models/Order');
const Product = require('../models/Product'); // If you want to validate product existence

const addToCart = async (req, res) => {
  try {
    const { productId, quantity, total, userId } = req.body;

    if (!productId || !quantity || !total || !userId) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Optional: Validate product exists
    // const product = await Product.findById(productId);
    // if (!product) return res.status(404).json({ error: 'Product not found' });

    const newOrder = new Order({
      productId,
      quantity,
      total,
      userId,
    });

    await newOrder.save();

    res.status(201).json({ message: 'Order added to cart successfully' });
  } catch (error) {
    console.error('Add to cart error:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { addToCart };