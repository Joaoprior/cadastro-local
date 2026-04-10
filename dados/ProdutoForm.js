import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';
import { styles } from './CommonStyles';
import GestorDados from './GestorDados';

export default function ProdutoForm({ navigation }) {
  const gestor = new GestorDados();

  const [codigo, setCodigo] = useState('');
  const [nome, setNome] = useState('');
  const [quantidade, setQuantidade] = useState('');

  const salvar = async () => {
    if (!codigo || !nome || !quantidade) return;

    await gestor.adicionarProduto({
      codigo,
      nome,
      quantidade
    });

    navigation.goBack();
  };

  return (
    <View style={styles.container}>

      <TextInput
        placeholder="Código"
        value={codigo}
        onChangeText={setCodigo}
        style={styles.input}
        keyboardType="numeric"
      />

      <TextInput
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />

      <TextInput
        placeholder="Quantidade"
        value={quantidade}
        onChangeText={setQuantidade}
        style={styles.input}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.button} onPress={salvar}>
        <Text style={styles.buttonTextBig}>Salvar</Text>
      </TouchableOpacity>

    </View>
  );
}