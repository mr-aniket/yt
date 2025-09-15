import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, Button, FlatList, StyleSheet, ActivityIndicator, StatusBar } from 'react-native';
import { fetchVideos } from '../utils/api';
import { Video } from '../types/video';
import VidListItem from '../components/VidListItem';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen: React.FC<Props> = ({ navigation }) => {
    const [videos, setVideos] = useState<Video[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // Fetching videos
    const loadVideos = useCallback( async () => {
        setLoading( true );
        setError( null );
        try {
        const data = await fetchVideos();
        setVideos(data);
        } catch (error) {
        console.error('Error fetching videos:', error);
        } finally {
        setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadVideos();
    }, [loadVideos]);
    
    if (error) {
        return (
            <View style={styles.container}>
                <StatusBar backgroundColor="#1E3A8A" barStyle="light-content" />
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>Error: {error}</Text>
                    <Button title="Retry" onPress={loadVideos} />
                </View>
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

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#1E3A8A" barStyle="light-content" />
            <FlatList
                data={videos}
                renderItem={({ item }) => <VidListItem video={item} navigation={navigation} />}
                keyExtractor={item => item.id}
            />
        </View>
    );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#ffffff',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: 'red',
    marginBottom: 16,
    textAlign: 'center',
  },
});

export default HomeScreen;