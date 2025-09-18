import React from 'react';
import { Text, SafeAreaView, StyleSheet, View, Pressable } from 'react-native';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Tela01 from './Tela01';
import Tela02 from './Tela02';
import Tela03 from './Tela03';

const Stack = createNativeStackNavigator();
const Geleias = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Tela 1"
        component={Tela01}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="Compre sua geleia" component={Tela02} />
      <Stack.Screen name="Contate-nos" component={Tela03} />
    </Stack.Navigator>
  );
};

export default Geleias;
