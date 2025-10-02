import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const MenuItem = ({ item, onAddToCart }) => {
  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <Text style={styles.price}>Rp {item.price.toLocaleString('id-ID')}</Text>
      </View>
      <TouchableOpacity style={styles.addButton} onPress={() => onAddToCart(item)}>
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15, borderBottomWidth: 1, borderBottomColor: '#eee', backgroundColor: '#fff' },
  info: { flex: 1, marginRight: 15 },
  name: { fontSize: 16, fontWeight: 'bold' },
  description: { fontSize: 12, color: '#666', marginVertical: 4 },
  price: { fontSize: 14, color: '#007BFF', fontWeight: '500' },
  addButton: { backgroundColor: '#007BFF', borderRadius: 20, width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  addButtonText: { color: 'white', fontSize: 24, fontWeight: 'bold' },
});

export default MenuItem;