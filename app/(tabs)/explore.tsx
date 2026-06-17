import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ExploreScreen() {
  const [count, setCount] = useState(15);

  const handleIncrement = () => setCount(count + 1);
  const handleReset = () => setCount(0);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text testID="counterText" style={styles.text}>Поточне значення: {count}</Text>
        
        <TouchableOpacity style={styles.buttonIncrement} onPress={handleIncrement}>
          <Text style={styles.buttonText}>Додати +1</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.buttonReset} onPress={handleReset}>
          <Text style={styles.buttonText}>Скинути до нуля</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#121212',
    padding: 20
  },
  card: { 
    width: '100%', 
    maxWidth: 400, 
    backgroundColor: '#1e1e1e', 
    padding: 30, 
    borderRadius: 16, 
    alignItems: 'center', 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.3, 
    shadowRadius: 5, 
    elevation: 8 
  },
  text: { 
    fontSize: 24, 
    marginBottom: 30, 
    fontWeight: '600', 
    color: '#ffffff', 
    letterSpacing: 0.5 
  },
  buttonIncrement: { 
    backgroundColor: '#4CAF50', 
    paddingVertical: 14, 
    paddingHorizontal: 24, 
    borderRadius: 10, 
    width: '100%', 
    marginBottom: 12, 
    alignItems: 'center' 
  },
  buttonReset: { 
    backgroundColor: '#FF6B6B', 
    paddingVertical: 14, 
    paddingHorizontal: 24, 
    borderRadius: 10, 
    width: '100%', 
    alignItems: 'center' 
  },
  buttonText: { 
    color: '#ffffff', 
    fontSize: 16, 
    fontWeight: 'bold', 
    textTransform: 'uppercase' 
  }
});