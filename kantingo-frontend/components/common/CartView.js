import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const CartView = ({ cartItems, onPlaceOrder }) => {
  if (cartItems.length === 0) {
    return null; // Don't show anything if cart is empty
  }

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.itemText}>{totalItems} item(s)</Text>
        <Text style={styles.totalText}>Rp {totalPrice.toLocaleString('id-ID')}</Text>
      </View>
      <TouchableOpacity style={styles.button} onPress={onPlaceOrder}>
        <Text style={styles.buttonText}>Place Order</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'white', padding: 15, borderTopWidth: 1, borderTopColor: '#ddd', shadowColor: '#000', shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 5, },
  itemText: { fontSize: 16 },
  totalText: { fontSize: 18, fontWeight: 'bold' },
  button: { backgroundColor: '#28a745', paddingVertical: 12, paddingHorizontal: 30, borderRadius: 8 },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
});

export default CartView;