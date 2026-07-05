import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import styles from "./styles";
import niveis from "./niveis"; // ajuste o caminho se necessário

export default function Pontuacao({ navigation }) {
  const [pontos, setPontos] = useState(0);

  useEffect(() => {
    carregarPontuacao();
  }, []);

  async function carregarPontuacao() {
    try {
      const valor = await AsyncStorage.getItem("pontuacao");
      setPontos(valor ? parseInt(valor, 10) : 0);
    } catch (error) {
      console.log("Erro ao carregar pontuação:", error);
    }
  }

  const nivelAtual = niveis.find(
    (nivel) => pontos >= nivel.min && pontos <= nivel.max
  );

  return (
    <View style={styles.container}>
    
    <Image
            source={require('../../assets/medalha.png')}
            style={styles.medalha}
          />

      <Text style={styles.titulo}>
  Nível: {nivelAtual?.nome}
</Text>

<Text style={styles.frase}>
  {nivelAtual?.frase}
</Text>

<Text style={styles.frase}>
        🌱 Pontuação: {pontos}
      </Text>

<TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.textoBotao}>Voltar</Text>
      </TouchableOpacity>

    </View>
  );
}