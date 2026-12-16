import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { useApp } from '../context/AppContext';
import { s } from '../theme';

export default function WarehouseScreen() {
  const { items } = useApp();
  const inStock = items.filter((i) => i.quantity > 0);

  return (
    <View style={s.screen}>
      <Text style={s.title}>In warehouse</Text>
      <FlatList
        data={inStock}
        keyExtractor={(i) => i.code}
        renderItem={({ item }) => (
          <View style={s.card}>
            <Text style={s.text}>{item.name} — Qty: {item.quantity}</Text>
            <Text style={s.muted}>{item.description}</Text>
          </View>
        )}
      />
    </View>
  );
}
