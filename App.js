import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { AppProvider, useApp } from './context/AppContext';
import AuthScreen from './screens/AuthScreen';
import ScanScreen from './screens/ScanScreen';
import WarehouseScreen from './screens/WarehouseScreen';
import IssuedScreen from './screens/IssuedScreen';

const tabs = { Scan: ScanScreen, Warehouse: WarehouseScreen, Issued: IssuedScreen };

function Main() {
  const { user, logout } = useApp();
  const [tab, setTab] = useState('Scan');

  if (!user) return <AuthScreen />;

  const Screen = tabs[tab];
  return (
    <View style={{ flex: 1, backgroundColor: '#0f172a' }}>
      <View style={{ flex: 1 }}><Screen /></View>
      <View style={{ flexDirection: 'row', backgroundColor: '#1e293b', paddingBottom: 20 }}>
        {Object.keys(tabs).map((t) => (
          <TouchableOpacity key={t} style={{ flex: 1, padding: 16, alignItems: 'center' }} onPress={() => setTab(t)}>
            <Text style={{ color: tab === t ? '#f97316' : '#94a3b8', fontWeight: 'bold' }}>{t}</Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity style={{ flex: 1, padding: 16, alignItems: 'center' }} onPress={logout}>
          <Text style={{ color: '#94a3b8', fontWeight: 'bold' }}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Main />
    </AppProvider>
  );
}
