import React from 'react';
import { Text, SafeAreaView, StyleSheet, View, Pressable, StatusBar, ImageBackground, Image, Dimensions } from 'react-native';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const { height } = Dimensions.get('window'); // Obtém a altura da tela

const Home=()=>{
  return(
    <SafeAreaView style={estilo.conteiner}>
      <View style={estilo.daImagem}>
        <Image source={require('../assets/geleia.png')} style={ estilo.header } resizeMode={'contain'} />
      </View>
      <View style={estilo.doTexto}>
        <Text style={estilo.texto}> 
          A melhor marca de geleias do Fernando Prestes {"\n"} (Talvez também a única) {"\n"}
Jelly Iteriva te apresenta a melhor qualidade de geleias que se pode oferecer, por um preço justo e garantia de deleite ao consumir{"\n"}{"\n"}
Bem-vindos :)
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
    flexDirection: 'row',
    flexWrap: 'wrap',
    textAlign: 'center',
    justifyContent: 'center',
  },

  daImagem: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    position: 'absolute', top: 0, left: 0, right: 0,
    marginTop: 50,
    height: height * 0.3,
    width: '100%',
    
  },

  header: {
    width: 400,
    height: '100%',
  },

  doTexto: {
    width: '80%'
  },

  texto: {
    position: 'absolute', top: 40,
    fontSize: 20, 
    textAlign: 'center'
  }

})

export default Home;