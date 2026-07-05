import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  medalha: {
    width: 300,
    height: 300,
    resizeMode: 'contain',
  },
  
  titulo: {
    fontSize: 24,
    marginBottom: 30,
    fontWeight: 'bold',
  },

  botao: {
    backgroundColor: '#2E7D32',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },

  textoBotao: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  frase: {
    marginBottom: 30,
  },
  
});