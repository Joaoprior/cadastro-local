import React, { useState, useEffect } from 'react';
import { View, FlatList, TouchableOpacity, Text } from 'react-native';
import { useIsFocused } from '@react-navigation/native';

import ProdutoItem from './ProdutoItem';
import { styles } from './CommonStyles';
import GestorDados from './GestorDados';

export default function ProdutoLista({ navigation }) {
  const gestor = new GestorDados();
  const [produtos, setProdutos] = useState([]);
  const isFocused = useIsFocused();

  useEffect(() => {
    carregar();
  }, [isFocused]);

  const carregar = async () => {
    const lista = await gestor.obterTodos();
    setProdutos(lista);
  };

  const remover = async (codigo) => {
    await gestor.removerProduto(codigo);
    carregar();
  };

  return (
    <View style={styles.container}>

      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigation.navigate('Form')}
      >
        <Text style={styles.buttonTextBig}>Novo Produto</Text>
      </TouchableOpacity>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.CODIGO.toString()}
        renderItem={({ item }) => (
          <ProdutoItem 
            produto={{
              codigo: item.CODIGO,
              nome: item.NOME,
              quantidade: item.QUANTIDADE
            }} 
            onDelete={remover} 
          />
        )}
      />

    </View>
  );
}