import React from 'react';
import { View, Button, StyleSheet, StatusBar } from 'react-native';
import WebView from 'react-native-webview';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Video'>;

const VideoScreen: React.FC<Props> = ({ route, navigation }) => {
  const { id } = route.params;
  const videoUrl = `https://www.youtube.com/embed/${id}`;

  return (
    <View style={styles.container}>
        <StatusBar backgroundColor="#1E3A8A" barStyle="light-content" />
        <WebView
            source={{ uri: videoUrl }}
            style={styles.webview}
            allowsFullscreenVideo
            javaScriptEnabled
            mediaPlaybackRequiresUserAction={false}
        />
      <Button title="Back to Home" onPress={() => navigation.goBack()} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
});

export default VideoScreen;