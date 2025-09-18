import React from 'react';
import { Text, SafeAreaView, StyleSheet, View, Pressable, StatusBar, Image, Dimensions } from 'react-native';

const { height } = Dimensions.get('window'); // Obtém a altura da tela

const Info=()=>{
  return(
    <SafeAreaView style={estilo.conteiner}>
     <View style={estilo.daImagem}>
        <Image source={require('../assets/lacinho.jpg')} style={ estilo.header } resizeMode={'contain'} />
      </View>
      <View style={estilo.doTexto}>
        <Text style={estilo.texto}> 
          Jelly Iteriva surgiu em algum dia de 2024 com a urgência de nomear a mais nova e sensacional marca de geleias, superior a todas as outras e com suas geleias de 50 reais (cujo conteúdo era meio ausente). Desde então, encanta os corações de todas as pessoas que têm o deleite de conhecê-la. {"\n"}{"\n"}
          Desde o design de seu primeiro rótulo ao design de seu próprio website, agora disponível também em mobile. Compre nossas geleias totalmente originais e talvez com levíssima inspiração na Queensberry.{"\n"}{"\n"}
          By: Evelyn e Pedro, 2º DS
        </Text>
      </View>
    </SafeAreaView>
  )
}
const estilo = StyleSheet.create({

  conteiner: {
    flex: 1,
    marginTop: StatusBar.currentHeight || 0,
    backgroundColor: '#fff',
    justifyContent: 'space-between',
  },

  daImagem: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    position: 'absolute', top: 0, left: 0, right: 0,
    marginTop: 50,
    height: height * 0.2,
    width: '100%',
    
  },

  header: {
    width: 300,
    height: '100%',
  },

   doTexto: {
    height: height * 0.68, // Define a altura proporcional ao tamanho da tela
    width: '90%',
    paddingHorizontal: 16, // Ajusta o espaço interno lateralmente
    marginHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 0,
    display: 'flex', // Garante que o layout flex funcione corretamente
  },

  texto: {
    position: 'absolute', top: 40,
    fontSize: 20, 
    textAlign: 'center'
  }
  
});

export default Info;