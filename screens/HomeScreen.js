import React, { useContext, useLayoutEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppContext } from '../context/AppContext';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function HomeScreen({ navigation }) {
  const { userName } = useContext(AppContext);

  useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  const buttons = [
    { title: 'API', icon: 'api', route: 'API' },
    { title: 'About Us', icon: 'information-outline', route: 'About Us' },
    { title: 'FAQs', icon: 'comment-question-outline', route: 'FAQs' },
    { title: 'Contact', icon: 'phone-outline', route: 'Contact' },
    { title: 'Booking', icon: 'calendar-check-outline', route: 'Booking' },
  ];

  return (
    <ImageBackground
      source={require('../assets/background2.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      
      <LinearGradient
        colors={['rgba(0,0,0,0.85)', 'rgba(0,0,0,0.3)', 'rgba(0,0,0,0.9)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
         
          <LinearGradient
            colors={['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.05)']}
            style={styles.welcomeCard}
          >
            <Text style={styles.welcomeText}>Mir se erdhe ne sallonititi App </Text>
            <Text style={styles.userName}>{userName}</Text>
            <View style={styles.glowBar} />
          </LinearGradient>

          
          <View style={styles.buttonContainer}>
            {buttons.map((btn, index) => (
              <TouchableOpacity
                key={index}
                style={styles.button}
                onPress={() => navigation.navigate(btn.route)}
                activeOpacity={0.85}
              >
                <LinearGradient
                  colors={['#FFD700', '#E6BE8A']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.buttonGradient}
                >
                  <Icon name={btn.icon} size={26} color="#000" style={styles.icon} />
                  <Text style={styles.buttonText}>{btn.title}</Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 25,
  },
  welcomeCard: {
    width: '90%',
    alignItems: 'center',
    borderRadius: 25,
    paddingVertical: 35,
    marginBottom: 50,
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    borderColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1,
    backdropFilter: 'blur(20px)', 
  },
  glowBar: {
    width: 80,
    height: 5,
    backgroundColor: '#D4AF37',
    borderRadius: 10,
    marginTop: 15,
    shadowColor: '#D4AF37',
    shadowOpacity: 0.8,
    shadowRadius: 10,
  },
  welcomeText: {
    color: '#fff',
    fontSize: 18,
    opacity: 0.9,
  },
  userName: {
    fontSize: 34,
    fontWeight: '700',
    color: '#FFD700',
    marginTop: 5,
    textShadowColor: 'rgba(0,0,0,0.75)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  button: {
    width: '85%',
    borderRadius: 35,
    marginVertical: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 35,
  },
  icon: {
    marginRight: 10,
  },
  buttonText: {
    color: '#000',
    fontSize: 19,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
