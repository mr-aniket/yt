import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import VideoScreen from '../screens/VideoScreen';

export type RootStackParamList = {
  Home: undefined;
  Video: { id: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Videos' }} />
        <Stack.Screen name="Video" component={VideoScreen} options={{ title: 'Playing' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;