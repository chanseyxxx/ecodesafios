import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import styles from "./styles";
import frases from "./frases";

export default function Desafios({ navigation }) {
  const [desafioAtual, setDesafioAtual] = useState(null);
  const [pontos, setPontos] = useState(0);

  useEffect(() => {
    carregarPontuacao();
    gerarDesafio();
  }, []);

  async function carregarPontuacao() {
    try {
      const valor = await AsyncStorage.getItem("pontuacao");

      if (valor !== null) {
        setPontos(parseInt(valor));
      }
    } catch (error) {
      console.log(error);
    }
  }

  function gerarDesafio() {
    const desafio =
      frases[Math.floor(Math.random() * frases.length)];

    setDesafioAtual(desafio);
  }

  async function concluirDesafio() {
    if (!desafioAtual) return;

    const novaPontuacao = pontos + desafioAtual.pontos;

    setPontos(novaPontuacao);

    try {
      await AsyncStorage.setItem(
        "pontuacao",
        novaPontuacao.toString()
      );
    } catch (error) {
      console.log(error);
    }

    // Gera automaticamente outro desafio
    gerarDesafio();
  }

  return (
    <View style={styles.container}>

      {desafioAtual && (
        <>
          <Text >
            <Text style={{ fontWeight: "bold" }}>
              {desafioAtual.titulo}
            </Text>
          </Text>

          <Text style={styles.titulo}>
            {desafioAtual.descricao}
          </Text>

          <Text style={styles.frase}>
            ⭐ Vale {desafioAtual.pontos} pontos
          </Text>
        </>
      )}

      <Text >
        Descubra qual é seu desafio sustentável de hoje!
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={gerarDesafio}
      >
        <Text style={styles.textoBotao}>
          Gerar outro desafio
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={concluirDesafio}
      >
        <Text style={styles.textoBotao}>
          Desafio concluído!
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.textoBotao}>Voltar</Text>
      </TouchableOpacity>

    </View>
  );
}