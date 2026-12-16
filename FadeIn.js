import React, { useEffect, useRef } from 'react';
import { Animated } from 'react-native';

// The one animation used in the app: fade + slide up
export default function FadeIn({ children, style }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(v, { toValue: 1, duration: 500, useNativeDriver: true }).start();
  }, []);
  return (
    <Animated.View
      style={[style, { opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [30, 0] }) }] }]}
    >
      {children}
    </Animated.View>
  );
}
