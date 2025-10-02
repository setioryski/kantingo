const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const OrderSchema = new mongoose.Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  items: [
    {
      menuItem: { type: Schema.Types.ObjectId, ref: 'MenuItem', required: true },
      quantity: { type: Number, required: true, min: 1 },
      notes: { type: String },
    },
  ],
  totalPrice: { type: Number, required: true },
  status: {
    type: String,
    enum: ['placed', 'sent_to_canteen', 'ready_for_pickup', 'delivered', 'cancelled'],
    default: 'placed',
  },
  isPaid: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);