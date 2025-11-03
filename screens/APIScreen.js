import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  Animated,
  SafeAreaView,
  ImageBackground,
} from 'react-native';
import axios from 'axios';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function ServicesScreen() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/posts?_limit=10')
      .then((response) => {
        setServices(response.data);
        setLoading(false);

        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }).start();
      })
      .catch((error) => {
        console.error('Error fetching API:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <ImageBackground
        source={require('../assets/background2.jpg')}
        style={styles.background}
        resizeMode="cover"
      >
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FFD700" />
          <Text style={styles.loadingText}>Loading API...</Text>
        </View>
      </ImageBackground>
    );
  }

  const renderItem = ({ item }) => (
    <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
      <LinearGradient
        colors={['#1a1a1a', '#000000']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.cardGradient}
      >
        <View style={styles.cardHeader}>
          <Icon name="cog-outline" size={24} color="#FFD700" />
          <Text style={styles.cardTitle} numberOfLines={1}>
            {item.title}
          </Text>
        </View>
        <Text style={styles.cardBody} numberOfLines={2}>
          {item.body}
        </Text>
        <TouchableOpacity style={styles.learnMoreButton}>
          <Text style={styles.learnMoreText}>Learn More →</Text>
        </TouchableOpacity>
      </LinearGradient>
    </Animated.View>
  );

  return (
    <ImageBackground
      source={require('../assets/background2.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={{ flex: 1 }}>
        
        <LinearGradient
          colors={['#000000', '#141414', '#1f1f1f']}
          style={styles.header}
        >
          <Text style={styles.headerTitle}>Our API</Text>
          <Text style={styles.headerSubtitle}>Explore our Api</Text>
        </LinearGradient>

       
        <FlatList
          data={services}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  header: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomWidth: 0.3,
    borderBottomColor: '#333',
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#FFD700',
    marginBottom: 5,
  },
  headerSubtitle: {
    color: '#aaa',
    fontSize: 14,
    letterSpacing: 0.5,
  },
  listContent: {
    padding: 15,
    paddingBottom: 100,
  },
  card: {
    borderRadius: 20,
    marginVertical: 10,
    overflow: 'hidden',
    borderColor: '#FFD70033',
    borderWidth: 1,
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  cardGradient: {
    padding: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardTitle: {
    color: '#FFD700',
    fontSize: 17,
    fontWeight: '700',
    marginLeft: 10,
    flexShrink: 1,
  },
  cardBody: {
    color: '#ddd',
    fontSize: 14,
    opacity: 0.85,
    marginBottom: 15,
  },
  learnMoreButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFD70022',
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 20,
    borderColor: '#FFD70055',
    borderWidth: 1,
  },
  learnMoreText: {
    color: '#FFD700',
    fontWeight: '600',
    fontSize: 13,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#FFD700',
    marginTop: 10,
    fontSize: 16,
    fontWeight: '500',
  },
});
