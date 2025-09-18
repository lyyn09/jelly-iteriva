import { Text, SafeAreaView, StyleSheet, View, Pressable } from 'react-native';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';

import Home from './components/Home';
import Produto from './components/Geleias';
import Tab03 from './components/Info';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

//--- telas componentes ----------

//--------------------------------

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ tabBarShowLabel: false }}>
        <Tab.Screen
          name="tela 1"
          component={Home}
          options={{
            headerShown: false,
            tabBarIcon: ({ focused, color, size }) => {
              return <Ionicons name={'home'} size={20} color={'#000'} />;
            },
          }}
        />
        <Tab.Screen
          name="tela 2"
          component={Produto}
          options={{
            headerShown: false,
            tabBarIcon: ({ focused, color, size }) => {
              return <Ionicons name={'basket'} size={20} color={'#000'} />;
            },
          }}
        />
        <Tab.Screen
          name="tela 3"
          component={Tab03}
          options={{
            headerShown: false,
            tabBarIcon: ({ focused, color, size }) => {
              return <Ionicons name={'information-circle'} size={20} color={'#000'} />;
            },
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
