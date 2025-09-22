import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { getHello, checkBackendHealth } from './shared/api.js';

export default function App() {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchHelloMessage();
  }, []);

  const fetchHelloMessage = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Note: Use your computer's IP address instead of 127.0.0.1 for physical device testing
      // You can find your IP with: ipconfig (Windows) or ifconfig (Mac/Linux)
      const data = await getHello();
      setMessage(data.message);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Backend is offline or unreachable');
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    fetchHelloMessage();
  };

  const showTipAlert = () => {
    Alert.alert(
      "Connection Tip",
      "If testing on a physical device, replace '127.0.0.1' with your computer's IP address in the code.",
      [{ text: "OK" }]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      
      <Text style={styles.title}>Mechconnect Mobile</Text>
      
      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0000ff" />
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      )}
      
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>Connection Error</Text>
          <Text style={styles.errorText}>{error}</Text>
          <Text style={styles.fallbackText}>
            Showing fallback: Welcome to Mechconnect Mobile App!
          </Text>
          
          <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
            <Text style={styles.buttonText}>Retry Connection</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.tipButton} onPress={showTipAlert}>
            <Text style={styles.buttonText}>Connection Tip</Text>
          </TouchableOpacity>
        </View>
      )}
      
      {message && !loading && !error && (
        <View style={styles.successContainer}>
          <Text style={styles.successTitle}>Backend Response:</Text>
          <Text style={styles.messageText}>{message}</Text>
          
          <TouchableOpacity style={styles.refreshButton} onPress={handleRetry}>
            <Text style={styles.buttonText}>Refresh</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  loadingContainer: {
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    backgroundColor: '#ffe6e6',
    padding: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ff6b6b',
    alignItems: 'center',
    maxWidth: '100%',
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#d63031',
    marginBottom: 10,
  },
  errorText: {
    fontSize: 16,
    color: '#d63031',
    textAlign: 'center',
    marginBottom: 15,
  },
  fallbackText: {
    fontSize: 16,
    color: '#2d3436',
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    padding: 10,
    borderRadius: 5,
  },
  successContainer: {
    backgroundColor: '#e6ffe6',
    padding: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#6bcf7f',
    alignItems: 'center',
    maxWidth: '100%',
  },
  successTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2d3436',
    marginBottom: 10,
  },
  messageText: {
    fontSize: 18,
    color: '#2d3436',
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    padding: 15,
    borderRadius: 5,
  },
  retryButton: {
    backgroundColor: '#ff7675',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 5,
    marginTop: 10,
  },
  refreshButton: {
    backgroundColor: '#74b9ff',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 5,
  },
  tipButton: {
    backgroundColor: '#fdcb6e',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 5,
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});