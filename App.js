import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import ProdutoLista from './dados/ProdutoLista';
import ProdutoForm from './dados/ProdutoForm';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Lista" component={ProdutoLista} />
        <Stack.Screen name="Form" component={ProdutoForm} options={{ title: 'Novo Produto' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}