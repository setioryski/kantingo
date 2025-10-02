import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, RefreshControl } from 'react-native';
import { getMyOrders } from '../api/apiService';

const OrderStatusScreen = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const loadOrders = async () => {
        try {
            const response = await getMyOrders();
            setOrders(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        loadOrders();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        loadOrders();
    };

    const renderOrderItem = ({ item }) => (
        <View style={styles.orderCard}>
            <Text style={styles.orderId}>Order ID: ...{item._id.slice(-6)}</Text>
            <Text style={styles.status}>Status: {item.status.replace('_', ' ').toUpperCase()}</Text>
            {item.items.map(product => (
                <Text key={product._id} style={styles.itemText}>- {product.quantity}x {product.menuItem.name}</Text>
            ))}
            <Text style={styles.total}>Total: Rp {item.totalPrice.toLocaleString('id-ID')}</Text>
        </View>
    );

    if (loading) {
        return <ActivityIndicator size="large" style={styles.centered} />;
    }

    return (
        <FlatList
            data={orders}
            keyExtractor={(item) => item._id}
            renderItem={renderOrderItem}
            ListEmptyComponent={<Text style={styles.centered}>No orders found.</Text>}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            style={styles.container}
        />
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    centered: { flex: 1, textAlign: 'center', marginTop: 50 },
    orderCard: { backgroundColor: 'white', padding: 15, marginVertical: 8, marginHorizontal: 10, borderRadius: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.2, shadowRadius: 1.4, elevation: 2, },
    orderId: { fontWeight: 'bold', fontSize: 16, marginBottom: 5 },
    status: { fontStyle: 'italic', color: '#666', marginBottom: 10 },
    itemText: { fontSize: 14, color: '#333' },
    total: { fontWeight: 'bold', marginTop: 10, textAlign: 'right' },
});

export default OrderStatusScreen;