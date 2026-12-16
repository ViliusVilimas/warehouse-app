import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useApp } from '../context/AppContext';
import FadeIn from '../FadeIn';
import { s } from '../theme';

export default function AuthScreen() {
  const { login, register } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
const submit = async () => {
  try {
    await (isLogin ? login(email, password) : register(email, password));
  } catch (e) {
    alert(e.code);
  }
};
  return (
    <View style={[s.screen, { justifyContent: 'center' }]}>
      <FadeIn>
        <Text style={s.title}>📦 Warehouse</Text>
        <TextInput style={s.input} placeholder="Email" placeholderTextColor="#94a3b8" autoCapitalize="none" value={email} onChangeText={setEmail} />
        <TextInput style={s.input} placeholder="Password" placeholderTextColor="#94a3b8" secureTextEntry value={password} onChangeText={setPassword} />
        <TouchableOpacity style={s.btn} onPress={submit}>
          <Text style={s.btnText}>{isLogin ? 'Log in' : 'Register'}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
          <Text style={[s.muted, { textAlign: 'center' }]}>{isLogin ? 'No account? Register' : 'Have an account? Log in'}</Text>
        </TouchableOpacity>
      </FadeIn>
    </View>
  );
}
