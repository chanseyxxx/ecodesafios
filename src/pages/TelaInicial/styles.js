import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    width: 300,
    height: 300,
    resizeMode: 'contain',
  },

  botao: {
  width: 220,
  backgroundColor: '#2E7D32',
  paddingVertical: 15,
  borderRadius: 10,
  alignItems: 'center',
  marginTop: 20,
},

textoBotao: {
  color: '#fff',
  fontSize: 18,
  fontWeight: 'bold',
},
});