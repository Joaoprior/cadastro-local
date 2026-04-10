import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './CommonStyles';

export default function ProdutoItem({ produto, onDelete }) {
  return (
    <View style={{
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 10,
      paddingBottom: 10,
      borderBottomWidth: 1,
      borderBottomColor: '#ccc'
    }}>

      <View>
        <Text style={styles.textItem}>
          {produto.codigo} - {produto.nome}
        </Text>
        <Text>Quantidade: {produto.quantidade}</Text>
      </View>

      <TouchableOpacity 
        style={styles.deleteButton}
        onPress={() => onDelete(produto.codigo)}
      >
        <Text style={{ color: '#fff' }}>X</Text>
      </TouchableOpacity>

    </View>
  );
}