import React, { useState, useEffect } from 'react';
import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, StatusBar } from 'react-native';
import { fetchVideos } from '../utils/api';
import { Video } from '../types/video';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showSplash, setShowSplash] = useState<boolean>(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);

    // Fetching videos
    const loadVideos = async () => {
      try {
        const data = await fetchVideos();
        setVideos(data);
      } catch (error) {
        console.error('Error fetching videos:', error);
      } finally {
        setLoading(false);
      }
    };
    loadVideos();

    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return (
      <View style={styles.splash}>
        <StatusBar backgroundColor="#1E3A8A" barStyle="light-content" />
        <Text style={styles.splashText}>Y T</Text>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.container}>
        <StatusBar backgroundColor="#1E3A8A" barStyle="light-content" />
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  const renderItem = ({ item }: { item: Video }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => navigation.navigate('Video', { id: item.id })}
    >
        <View style={ styles.textContainer }>
            <Text style={styles.title}>{item.title}</Text>
            <Text>Duration: {item.duration}</Text>
            <Text style={styles.channel}>{item.channel}</Text>
        </View>
      <Image
        source={{ uri: item.thumbnail }}
        style={ styles.thumbnail }
        resizeMode="cover"
      />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
        <StatusBar backgroundColor="#1E3A8A" barStyle="light-content" />
        <FlatList
            data={videos}
            renderItem={renderItem}
            keyExtractor={item => item.id}
        />
    </View>
  );
};

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  splashText: {
    fontSize: 50,
    fontWeight: 'bold',
  },
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#ffffff',
  },
  item: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#cccccc',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
    marginRight: 16,
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  channel: {
    fontSize: 13,
    fontWeight: 'bold',
  },
  thumbnail: {
    width: 120,
    height: 80,
    borderRadius: 4,
  },
});

export default HomeScreen;