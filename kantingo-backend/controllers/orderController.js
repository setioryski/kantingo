const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');
const User = require('../models/User'); // Required for creating a dummy user

exports.createOrder = async (req, res) => {
  try {
    const { items } = req.body;
    
    // --- In a real app, userId comes from a JWT token after login ---
    // For this example, we'll find or create a dummy user.
    let user = await User.findOne({ email: 'employee@example.com' });
    if (!user) {
        user = await new User({ name: 'Default Employee', email: 'employee@example.com', password: 'password' }).save();
    }
    const userId = user._id;
    // --- End of dummy user logic ---


    if (!items || items.length === 0) {
      return res.status(400).json({ msg: 'No order items found' });
    }

    let totalPrice = 0;
    const populatedItems = [];

    for (const item of items) {
      const menuItem = await MenuItem.findById(item.menuItemId);
      if (!menuItem) {
        return res.status(404).json({ msg: `Menu item not found` });
      }
      totalPrice += menuItem.price * item.quantity;
      populatedItems.push({
        menuItem: item.menuItemId,
        quantity: item.quantity,
        notes: item.notes || '',
      });
    }

    const order = new Order({
      user: userId,
      items: populatedItems,
      totalPrice,
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.getMyOrders = async (req, res) => {
    try {
        // --- Dummy user logic again ---
        let user = await User.findOne({ email: 'employee@example.com' });
        if (!user) {
            return res.status(404).json({ msg: 'User not found. Please place an order first to create the user.' });
        }
        const userId = user._id;
        // --- End of dummy user logic ---

        const orders = await Order.find({ user: userId }).sort({ createdAt: -1 }).populate('items.menuItem', 'name price');
        res.json(orders);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};