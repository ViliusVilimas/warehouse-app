import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { useApp } from '../context/AppContext';
import { s } from '../theme';

export default function IssuedScreen() {
  const { issued } = useApp();

  return (
    <View style={s.screen}>
      <Text style={s.title}>Issued items</Text>
      <FlatList
        data={issued}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={s.card}>
            <Text style={s.text}>{item.name}</Text>
            <Text style={s.muted}>{new Date(item.issuedDate).toLocaleString()} · {item.issuedBy}</Text>
          </View>
        )}
      />
    </View>
  );
}
