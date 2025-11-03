import React, { useState, useLayoutEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  Platform,
  ImageBackground,
  Animated,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function BookingScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [errors, setErrors] = useState({});
  const headerAnim = new Animated.Value(0);

  useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false });

    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, [navigation]);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.toLowerCase());
  const validatePhone = (phone) => /^[0-9]{7,15}$/.test(phone);

  const validateForm = () => {
    let valid = true;
    let errs = {};

    if (!name.trim()) errs.name = 'Name is required', valid = false;
    if (!validateEmail(email)) errs.email = 'Invalid email', valid = false;
    if (!validatePhone(phone)) errs.phone = 'Phone must be 7–15 digits', valid = false;
    if (!date || date < new Date()) errs.date = 'Please select a valid future date', valid = false;

    setErrors(errs);
    return valid;
  };

  const onSubmit = () => {
    if (!validateForm()) {
      Alert.alert('Validation Error', 'Please fix the errors before submitting.');
      return;
    }

    Alert.alert('Booking Confirmed', `Thanks, ${name}! Your booking is set for ${date.toDateString()}.`);

    setName('');
    setEmail('');
    setPhone('');
    setDate(new Date());
    setErrors({});
  };

  const onChangeDate = (event, selectedDate) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) setDate(selectedDate);
  };

  return (
    <ImageBackground
      source={require('../assets/background2.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <LinearGradient
        colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.3)']}
        style={styles.overlay}
      />

      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.arrowContainer}
          onPress={() => navigation.goBack()}
        >
          <Feather name="arrow-left" size={26} color="#000" />
        </TouchableOpacity>
      </View>

      <View style={styles.container}>
        <Animated.Text
          style={[
            styles.header,
            {
              opacity: headerAnim,
              transform: [
                {
                  translateY: headerAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-20, 0],
                  }),
                },
              ],
            },
          ]}
        >
          Book Your Appointment
        </Animated.Text>

        {['Name', 'Email', 'Phone'].map((label, index) => {
          const valueMap = { Name: name, Email: email, Phone: phone };
          const setterMap = { Name: setName, Email: setEmail, Phone: setPhone };
          const errorMap = { Name: errors.name, Email: errors.email, Phone: errors.phone };
          return (
            <View key={index}>
              <Text style={styles.label}>{label}</Text>
              <TextInput
                style={[styles.input, errorMap[label] && styles.inputError]}
                placeholder={`Enter your ${label.toLowerCase()}`}
                placeholderTextColor="#ddd"
                keyboardType={label === 'Email' ? 'email-address' : label === 'Phone' ? 'phone-pad' : 'default'}
                autoCapitalize={label === 'Email' ? 'none' : 'sentences'}
                value={valueMap[label]}
                onChangeText={setterMap[label]}
              />
              {errorMap[label] && <Text style={styles.errorText}>{errorMap[label]}</Text>}
            </View>
          );
        })}

        <Text style={styles.label}>Select Date</Text>
        <TouchableOpacity
          style={[styles.input, styles.dateInput, errors.date && styles.inputError]}
          onPress={() => setShowDatePicker(true)}
        >
          <Text style={{ color: date ? '#000' : '#999', fontWeight: '500' }}>
            {date ? date.toDateString() : 'Pick a date'}
          </Text>
        </TouchableOpacity>
        {errors.date && <Text style={styles.errorText}>{errors.date}</Text>}

        {showDatePicker && (
          <DateTimePicker
            value={date || new Date()}
            mode="date"
            display="default"
            minimumDate={new Date()}
            onChange={onChangeDate}
          />
        )}

        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={onSubmit}
        >
          <LinearGradient
            colors={['#ff7f50', '#ff6347']}
            style={styles.buttonGradient}
          >
            <Text style={styles.buttonText}>Confirm Booking</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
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
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  header: {
    fontSize: 34,
    fontWeight: '900',
    marginBottom: 25,
    color: '#fff',
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.85)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
    color: '#fff',
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  input: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 15,
    paddingHorizontal: 18,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 12,
    color: '#fff',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    backdropFilter: 'blur(8px)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  inputError: { borderColor: '#ff4d6d' },
  errorText: { color: '#ff4d6d', marginBottom: 10, fontSize: 14 },
  dateInput: { justifyContent: 'center' },
  button: {
    marginTop: 20,
    borderRadius: 15,
    overflow: 'hidden',
  },
  buttonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 15,
  },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 18 },
});
