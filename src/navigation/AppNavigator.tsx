import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { enableScreens } from 'react-native-screens';
import HomeScreen from '../screens/HomeScreen';
import VideoScreen from '../screens/VideoScreen';
import SplashScreen from '../screens/SplashScreen';

enableScreens();

export type RootStackParamList = {
    Splash: undefined;
    Home: undefined;
    Video: { id: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
            headerStyle: {
                backgroundColor: '#1E3A8A',
            },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: {
                fontWeight: 'bold',
                fontSize: 20,
            },
        }}
        >
        <Stack.Screen name="Splash" component={SplashScreen} options={{headerShown: false}} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'YT Videos' }} />
        <Stack.Screen name="Video" component={VideoScreen} options={{ title: 'Playing' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;