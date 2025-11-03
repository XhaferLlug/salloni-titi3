import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ImageBackground,
  Animated,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ContactScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [emailError, setEmailError] = useState('');
  const [messageError, setMessageError] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;
  const emailBorder = useRef(new Animated.Value(0)).current;
  const messageBorder = useRef(new Animated.Value(0)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;

  useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  useEffect(() => {
    validateForm();
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, [email, message]);

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.toLowerCase());

  const validateForm = () => {
    let valid = true;
    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address.');
      valid = false;
    } else setEmailError('');

    if (message.trim().length < 10) {
      setMessageError('Message must be at least 10 characters.');
      valid = false;
    } else setMessageError('');

    setIsFormValid(valid);
  };

  const handleSubmit = () => {
    if (!isFormValid) {
      shakeForm();
      Alert.alert('Validation Error', 'Please fix the errors before submitting.');
      return;
    }
    Alert.alert('Success', 'Your message was sent!');
    setEmail('');
    setMessage('');
  };

  // Button bounce effect
  const animateButtonPress = () => {
    Animated.sequence([
      Animated.timing(buttonScale, { toValue: 0.95, duration: 100, useNativeDriver: true }),
      Animated.timing(buttonScale, { toValue: 1, duration: 100, useNativeDriver: true }),
    ]).start();
  };

  // Input border animations
  const focusBorder = (borderAnim) => {
    Animated.timing(borderAnim, { toValue: 1, duration: 300, useNativeDriver: false }).start();
  };
  const blurBorder = (borderAnim) => {
    Animated.timing(borderAnim, { toValue: 0, duration: 300, useNativeDriver: false }).start();
  };

  // Shake animation for errors
  const shakeForm = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };

  return (
    <ImageBackground
      source={require('../assets/background2.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <LinearGradient colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.3)']} style={styles.overlay} />

      <View style={styles.topBar}>
        <TouchableOpacity style={styles.arrowContainer} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={26} color="#000" />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
        keyboardVerticalOffset={90}
      >
        <ScrollView contentContainerStyle={styles.container}>
          <Animated.View style={{ opacity: fadeAnim, transform: [{ translateX: shakeAnim }] }}>
            <Text style={styles.header}>Contact Us</Text>

            {/* Email Input */}
            <Animated.View
              style={[
                styles.inputWrapper,
                {
                  borderColor: emailBorder.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['#bbb', '#1E90FF'],
                  }),
                  shadowOpacity: emailBorder.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, 0.5],
                  }),
                },
              ]}
            >
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                placeholderTextColor="#ccc"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                onFocus={() => focusBorder(emailBorder)}
                onBlur={() => blurBorder(emailBorder)}
              />
            </Animated.View>
            {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}

            {/* Message Input */}
            <Animated.View
              style={[
                styles.inputWrapper,
                {
                  borderColor: messageBorder.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['#bbb', '#1E90FF'],
                  }),
                  shadowOpacity: messageBorder.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, 0.5],
                  }),
                },
              ]}
            >
              <Text style={styles.label}>Message</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Enter your message"
                placeholderTextColor="#ccc"
                value={message}
                onChangeText={setMessage}
                multiline
                numberOfLines={5}
                textAlignVertical="top"
                onFocus={() => focusBorder(messageBorder)}
                onBlur={() => blurBorder(messageBorder)}
              />
            </Animated.View>
            {messageError ? <Text style={styles.errorText}>{messageError}</Text> : null}

            <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
              <TouchableOpacity
                style={[styles.button, !isFormValid && styles.buttonDisabled]}
                onPress={() => {
                  animateButtonPress();
                  handleSubmit();
                }}
                disabled={!isFormValid}
              >
                <Text style={styles.buttonText}>Send</Text>
              </TouchableOpacity>
            </Animated.View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: { ...StyleSheet.absoluteFillObject },
  topBar: { position: 'absolute', top: 45, left: 20, zIndex: 20 },
  arrowContainer: {
    backgroundColor: '#fff',
    borderRadius: 30,
    padding: 8,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  flex: { flex: 1 },
  container: { padding: 20, flexGrow: 1, justifyContent: 'center' },
  header: {
    fontSize: 34,
    fontWeight: '900',
    marginBottom: 25,
    color: '#fff',
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.9)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 8,
  },
  label: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
    marginBottom: 5,
  },
  inputWrapper: {
    borderWidth: 2,
    borderRadius: 12,
    marginBottom: 10,
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: 'rgba(255,255,255,0.95)',
    shadowColor: '#1E90FF',
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
  },
  input: {
    fontSize: 16,
    color: '#333',
    paddingVertical: 6,
  },
  textArea: { height: 140 },
  errorText: { color: '#e63946', marginBottom: 10, fontSize: 14 },
  button: {
    backgroundColor: '#1E90FF',
    paddingVertical: 16,
    borderRadius: 14,
    marginTop: 15,
    alignItems: 'center',
    shadowColor: '#1E90FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  buttonDisabled: { backgroundColor: '#87CEFA' },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 18 },
});
