import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useApp } from '../context/AppContext';
import FadeIn from '../FadeIn';
import { s } from '../theme';

export default function ScanScreen() {
  const { findItem, receiveItem, issueItem } = useApp();
  const [permission, requestPermission] = useCameraPermissions();
  const [mode, setMode] = useState('receive'); // 'receive' | 'issue'
  const [code, setCode] = useState(null);
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const reset = () => { setCode(null); setMessage(''); setName(''); setDescription(''); };

  const onScan = async ({ data }) => {
    setCode(data);
    const item = findItem(data);
    if (mode === 'issue') {
      if (item && item.quantity > 0) {
        await issueItem(data);
        setMessage(`Issued 1 × ${item.name}`);
      } else {
        setMessage('Item not in stock');
      }
    } else if (item) {
      await receiveItem(data);
      setMessage(`Received 1 × ${item.name}`);
    }
    // receive + new item: form below is shown
  };

  const saveNew = async () => {
    await receiveItem(code, name, description);
    setMessage(`Registered and received 1 × ${name}`);
  };

  if (!permission?.granted) {
    return (
      <View style={[s.screen, { justifyContent: 'center' }]}>
        <TouchableOpacity style={s.btn} onPress={requestPermission}>
          <Text style={s.btnText}>Allow camera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const needsForm = code && mode === 'receive' && !findItem(code) && !message;

  return (
    <View style={s.screen}>
      <Text style={s.title}>Scan</Text>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <TouchableOpacity style={[s.btn, mode !== 'receive' && s.btnAlt, { flex: 1 }]} onPress={() => { setMode('receive'); reset(); }}>
          <Text style={s.btnText}>Receive</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[s.btn, mode !== 'issue' && s.btnAlt, { flex: 1 }]} onPress={() => { setMode('issue'); reset(); }}>
          <Text style={s.btnText}>Issue</Text>
        </TouchableOpacity>
      </View>

      {!code ? (
        <CameraView
          style={{ flex: 1, borderRadius: 12, overflow: 'hidden' }}
          barcodeScannerSettings={{ barcodeTypes: ['qr', 'ean13', 'ean8', 'code128', 'upc_a'] }}
          onBarcodeScanned={onScan}
        />
      ) : (
        <FadeIn style={s.card}>
          <Text style={s.muted}>Code: {code}</Text>
          {needsForm && (
            <View style={{ marginTop: 10 }}>
              <TextInput style={s.input} placeholder="Name" placeholderTextColor="#94a3b8" value={name} onChangeText={setName} />
              <TextInput style={s.input} placeholder="Description" placeholderTextColor="#94a3b8" value={description} onChangeText={setDescription} />
              <TouchableOpacity style={s.btn} onPress={saveNew}><Text style={s.btnText}>Save item</Text></TouchableOpacity>
            </View>
          )}
          {!!message && <Text style={[s.text, { marginVertical: 10 }]}>{message}</Text>}
          <TouchableOpacity style={[s.btn, s.btnAlt]} onPress={reset}><Text style={s.btnText}>Scan again</Text></TouchableOpacity>
        </FadeIn>
      )}
    </View>
  );
}
