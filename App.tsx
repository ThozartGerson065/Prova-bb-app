import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';


export default function App() {
  return (
    <View style={styles.container}>

      <Text style={styles.logo}>BANCO DO BRASIL</Text>
      <Text style={styles.ola}>Olá, Felipe Melo</Text>

      {/* Cartão de crédito */}
      <View style={styles.card}>
        <Text style={styles.titulo}>Cartão de crédito</Text>
        <Text style={styles.subtitulo}>Fatura</Text>

        <Text style={styles.valor}>R$ 1.500,00</Text>

        <TouchableOpacity style={styles.botao}>
          <Text style={styles.botaoTexto}>Pagar fatura</Text>
        </TouchableOpacity>
      </View>

      {/* Conta */}
      <View style={styles.card}>
        <Text style={styles.titulo}>Conta</Text>
        <Text style={styles.subtitulo}>Saldo disponível</Text>

        <Text style={styles.valor}>R$ 300,00</Text>

        <TouchableOpacity style={styles.botao}>
          <Text style={styles.botaoTexto}>Transferir</Text>
        </TouchableOpacity>
      </View>

      {/* Meus cartões */}
      <View style={styles.cartoes}>
        <Text style={styles.cartoesTexto}>Meus cartões</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#1E59AE',
    padding: 30
  },

  logo: {
    color: '#FFF200',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10
  },

  ola: {
    color: 'white',
    fontSize: 16,
    marginBottom: 30
  },

  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 30
  },

  titulo: {
    fontWeight: 'bold',
    fontSize: 16
  },

  subtitulo: {
    fontSize: 14,
    color: '#555'
  },

  valor: {
    fontSize: 28,
    fontWeight: 'bold',
    marginVertical: 10
  },

  botao: {
    backgroundColor: '#333',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    width: 120
  },

  botaoTexto: {
    color: 'white'
  },

  cartoes: {
    backgroundColor: '#FFF200',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center'
  },

  cartoesTexto: {
    fontWeight: 'bold'
  }

});

