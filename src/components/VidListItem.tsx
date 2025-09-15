import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Video } from '../types/video';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = {
  video: Video;
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

const VidListItem: React.FC<Props> = ({ video, navigation }) => {
  return (
    <TouchableOpacity
      style={styles.item}
      onPress={() => navigation.navigate('Video', { id: video.id })}
    >
      <View style={styles.textContainer}>
        <Text style={styles.title}>{video.title}</Text>
        <Text>Duration: {video.duration}</Text>
        <Text style={styles.channel}>{video.channel}</Text>
      </View>
      <Image
        source={{ uri: video.thumbnail }}
        style={styles.thumbnail}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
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

export default VidListItem;