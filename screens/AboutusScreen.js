import React, { useLayoutEffect, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Linking,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  Animated,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function AboutusScreen({ navigation }) {
  const fadeHeader = useRef(new Animated.Value(0)).current;
  const fadeDescription = useRef(new Animated.Value(0)).current;
  const fadeContacts = useRef(new Animated.Value(0)).current;

  useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  useEffect(() => {
    Animated.sequence([
      Animated.timing(fadeHeader, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(fadeDescription, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(fadeContacts, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" />

      <ImageBackground
        source={require('../assets/background2.jpg')}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      >
        <LinearGradient
          colors={['rgba(0,0,0,0.85)', 'rgba(0,0,0,0.25)']}
          style={StyleSheet.absoluteFill}
        />

        <SafeAreaView style={styles.container}>
          {/* Back Arrow */}
          <View style={styles.topBar}>
            <TouchableOpacity
              style={styles.arrowContainer}
              onPress={() => navigation.goBack()}
            >
              <Feather name="arrow-left" size={26} color="#FFD700" />
            </TouchableOpacity>
          </View>

          <Animated.Text style={[styles.header, { opacity: fadeHeader }]}>
            About Us
          </Animated.Text>

          <Animated.Text style={[styles.description, { opacity: fadeDescription }]}>
            Mirë se vini në aplikacionin tonë! Ne jemi të përkushtuar t'ju ofrojmë shërbimet dhe 
            përvojën më të mirë të përdoruesit. Ekipi ynë punon shumë për t'u përmirësuar vazhdimisht dhe për të
            sjellë veçori të reja që plotësojnë nevojat tuaja.
          </Animated.Text>

          <Animated.Text style={[styles.contactHeader, { opacity: fadeContacts }]}>
            Contact Us
          </Animated.Text>

          <Animated.View style={{ opacity: fadeContacts, width: '100%', alignItems: 'center' }}>
            <LinearGradient
              colors={['#FFD700', '#FFA500']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.contactCard}
            >
              <Feather name="mail" size={24} color="#000" />
              <Text
                style={styles.contactText}
                onPress={() => Linking.openURL('mailto:sallonititi@gmail.com')}
              >
                sallonititi@gmail.com
              </Text>
            </LinearGradient>

            <LinearGradient
              colors={['#FFD700', '#FFA500']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.contactCard}
            >
              <Feather name="phone" size={24} color="#000" />
              <Text
                style={styles.contactText}
                onPress={() => Linking.openURL('tel:+38345593066')}
              >
                +383 (123) 45678
              </Text>
            </LinearGradient>
          </Animated.View>

          
          <Animated.View style={[styles.socialRow, { opacity: fadeContacts }]}>
            <LinearGradient
              colors={['#3b5998', '#8b9dc3']}
              style={styles.socialButton}
            >
              <TouchableOpacity
                onPress={() => Linking.openURL('https://facebook.com/sallonititi')}
              >
                <MaterialCommunityIcons name="facebook" size={28} color="#fff" />
              </TouchableOpacity>
            </LinearGradient>

            <LinearGradient
              colors={['#c13584', '#e1306c']}
              style={styles.socialButton}
            >
              <TouchableOpacity
                onPress={() => Linking.openURL('https://instagram.com/sallonititi')}
              >
                <MaterialCommunityIcons name="instagram" size={28} color="#fff" />
              </TouchableOpacity>
            </LinearGradient>
          </Animated.View>
        </SafeAreaView>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  topBar: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 20,
  },
  arrowContainer: {
    backgroundColor: '#00000080',
    borderRadius: 30,
    padding: 10,
    elevation: 5,
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  header: {
    fontSize: 50,
    fontWeight: '800',
    marginBottom: 20,
    color: '#FFD700',
    textShadowColor: 'rgba(0,0,0,0.9)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 8,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#eee',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
    textShadowColor: 'rgba(0,0,0,0.7)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  contactHeader: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFD700',
    marginBottom: 15,
    textShadowColor: 'rgba(0,0,0,0.7)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 15,
    width: '85%',
    justifyContent: 'flex-start',
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 5,
    marginVertical: 8,
  },
  contactText: {
    fontSize: 16,
    color: '#000',
    marginLeft: 12,
    fontWeight: '500',
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '50%',
    marginTop: 25,
  },
  socialButton: {
    padding: 12,
    borderRadius: 50,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    marginHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
