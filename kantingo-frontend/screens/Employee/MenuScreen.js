import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, Button, Alert } from 'react-native';
import { fetchMenu, createOrder } from '../api/apiService';
import MenuItem from '../components/MenuItem';
import CartView from '../components/CartView';

const MenuScreen = ({ navigation }) => {
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState({}); // Use an object for easier quantity management
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadMenu = async () => {
      try {
        setLoading(true);
        const response = await fetchMenu();
        setMenu(response.data);
      } catch (err) {
        setError('Failed to fetch menu. Make sure the backend server is running.');
      } finally {
        setLoading(false);
      }
    };
    loadMenu();
  }, []);

  const handleAddToCart = (item) => {
    setCart(prevCart => {
      const existingItem = prevCart[item._id];
      return {
        ...prevCart,
        [item._id]: {
          ...item,
          quantity: existingItem ? existingItem.quantity + 1 : 1,
        },
      };
    });
  };

  const handlePlaceOrder = async () => {
    const items = Object.values(cart).map(item => ({
        menuItemId: item._id,
        quantity: item.quantity,
    }));

    if (items.length === 0) {
        Alert.alert("Empty Cart", "Please add items to your cart before placing an order.");
        return;
    }

    try {
        await createOrder({ items });
        Alert.alert('Success!', 'Your order has been placed.', [
            { text: 'OK', onPress: () => {
                setCart({});
                navigation.navigate('OrderStatus');
            }}
        ]);
    } catch (err) {
        Alert.alert('Error', 'Could not place order. Please try again.');
    }
  };


  if (loading) {
    return <ActivityIndicator size="large" style={styles.centered} />;
  }

  if (error) {
    return <View style={styles.centered}><Text style={styles.errorText}>{error}</Text></View>;
  }

  return (
    <View style={styles.container}>
      <Button title="View My Orders" onPress={() => navigation.navigate('OrderStatus')} />
      <FlatList
        data={menu}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => <MenuItem item={item} onAddToCart={handleAddToCart} />}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
      <CartView cartItems={Object.values(cart)} onPlaceOrder={handlePlaceOrder} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  errorText: { color: 'red', textAlign: 'center' },
});

export default MenuScreen;