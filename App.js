import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import TelaInicial from './src/pages/TelaInicial';
import Desafios from './src/pages/Desafios';
import Pontuacao from './src/pages/Pontuacao';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="TelaInicial"
          component={TelaInicial}
        />
        <Stack.Screen
          name="Desafios"
          component={Desafios}
        />
        <Stack.Screen 
        name="Pontuacao" 
        component={Pontuacao} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}