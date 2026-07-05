import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, Image, TouchableOpacity, Text } from 'react-native';

import styles from './styles';

export default function Tela({ navigation }) {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/logo.png')}
        style={styles.logo}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('Desafios')}
      >
        <Text style={styles.textoBotao}>Desafios</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao}
        onPress={() => navigation.navigate('Pontuacao')}
      >
        <Text style={styles.textoBotao}>Pontuação</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}