const MenuItem = require('../models/MenuItem');

exports.getMenuItems = async (req, res) => {
  try {
    const menuItems = await MenuItem.find({ isAvailable: true });
    res.json(menuItems);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// A helper function to easily add data to the database
exports.seedMenuItems = async (req, res) => {
    try {
        await MenuItem.deleteMany({}); // Clear existing items

        const items = [
            { name: 'Nasi Goreng Ayam', price: 15000, description: 'Classic Indonesian fried rice with chicken.' },
            { name: 'Mie Goreng', price: 14000, description: 'Stir-fried noodles with vegetables.' },
            { name: 'Soto Betawi', price: 20000, description: 'Rich beef soup with coconut milk.' },
            { name: 'Gado-Gado', price: 12000, description: 'Vegetable salad with peanut sauce.' },
            { name: 'Es Teh Manis', price: 5000, description: 'Sweet iced tea.' },
            { name: 'Kopi Hitam', price: 6000, description: 'Black coffee.' },
        ];

        await MenuItem.insertMany(items);
        res.status(201).json({ msg: 'Menu seeded successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};