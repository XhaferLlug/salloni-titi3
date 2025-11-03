import React, { useState, useLayoutEffect, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
  StyleSheet,
  ScrollView,
  Animated,
  ImageBackground,
  Dimensions,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental &&
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const { width, height } = Dimensions.get('window');

export default function FAQsScreen({ navigation }) {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const rotateAnims = useRef([]).current;
  const fadeHeader = useRef(new Animated.Value(0)).current;
  const particleAnim = useRef(new Animated.Value(0)).current;

  const data = [
    { q: 'What is this app?', a: 'A React Native demo app.' },
    { q: 'How do I use it?', a: 'Navigate and explore the features.' },
    { q: 'Is it fast?', a: 'Yes, optimized with React Native.' },
    { q: 'Can I customize it?', a: 'Absolutely, it’s fully customizable.' },
    { q: 'Is it open source?', a: 'Yes, feel free to contribute!' },
  ];

  if (rotateAnims.length === 0) {
    data.forEach(() => rotateAnims.push(new Animated.Value(0)));
  }

  useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  useEffect(() => {
    Animated.timing(fadeHeader, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Start floating particle animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(particleAnim, {
          toValue: 1,
          duration: 5000,
          useNativeDriver: true,
        }),
        Animated.timing(particleAnim, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const toggleExpand = (index) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);

    if (expandedIndex === index) {
      setExpandedIndex(null);
      Animated.timing(rotateAnims[index], {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      if (expandedIndex !== null) {
        Animated.timing(rotateAnims[expandedIndex], {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }).start();
      }
      setExpandedIndex(index);
      Animated.timing(rotateAnims[index], {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  };

  const getRotation = (index) =>
    rotateAnims[index].interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '90deg'],
    });

  // Particle floating positions using transform (fixes native driver error)
  const particleTranslateX = particleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [Math.random() * width, Math.random() * width],
  });

  const particleTranslateY = particleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [height + 50, -50],
  });

  return (
    <ImageBackground
      source={require('../assets/background2.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay} />

      {/* Floating particle */}
      <Animated.View
        style={[
          styles.particle,
          {
            transform: [
              { translateX: particleTranslateX },
              { translateY: particleTranslateY },
            ],
          },
        ]}
      />

      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.arrowContainer}
          onPress={() => navigation.goBack()}
        >
          <Feather name="arrow-left" size={26} color="#FFD700" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <Animated.View style={[styles.headerContainer, { opacity: fadeHeader }]}>
          <Text style={styles.headerText}>FAQs</Text>
        </Animated.View>

        {data.map((item, index) => {
          const rotation = getRotation(index);
          const isExpanded = expandedIndex === index;

          return (
            <TouchableOpacity
              key={index}
              onPress={() => toggleExpand(index)}
              activeOpacity={0.85}
              style={styles.cardWrapper}
            >
              <LinearGradient
                colors={isExpanded ? ['#FFD700', '#FFA500'] : ['#1E90FF', '#4682B4']}
                style={[styles.card, isExpanded && styles.expandedCard]}
              >
                <View style={styles.row}>
                  <Text style={styles.question}>{item.q}</Text>
                  <Animated.View style={{ transform: [{ rotateZ: rotation }] }}>
                    <Feather name="chevron-right" size={24} color="#fff" />
                  </Animated.View>
                </View>
                {isExpanded && (
                  <Animated.View
                    style={{
                      marginTop: 12,
                      opacity: rotateAnims[index],
                      transform: [
                        {
                          translateY: rotateAnims[index].interpolate({
                            inputRange: [0, 1],
                            outputRange: [-10, 0],
                          }),
                        },
                      ],
                    }}
                  >
                    <Text style={styles.answer}>{item.a}</Text>
                  </Animated.View>
                )}
              </LinearGradient>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  particle: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FFD700',
    opacity: 0.8,
  },
  topBar: { position: 'absolute', top: 45, left: 20, zIndex: 20 },
  arrowContainer: {
    backgroundColor: '#00000080',
    borderRadius: 30,
    padding: 8,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  container: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 140,
  },
  headerContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
  },
  headerText: { fontSize: 28, fontWeight: '700', color: '#1E90FF' },
  cardWrapper: { marginVertical: 8 },
  card: {
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 5,
  },
  expandedCard: { shadowOpacity: 0.35, elevation: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  question: { fontSize: 18, fontWeight: '700', color: '#fff', flex: 1, paddingRight: 10 },
  answer: { fontSize: 16, color: '#000', lineHeight: 22 },
});
