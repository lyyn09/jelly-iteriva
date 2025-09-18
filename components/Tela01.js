import React from 'react';
import { Text, SafeAreaView, StyleSheet, View, Pressable, StatusBar, Dimensions, Image } from 'react-native';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const { height } = Dimensions.get('window'); // Obtém a altura da tela

const Tela01=()=> {
  const navigation = useNavigation();
  return(
    <SafeAreaView style={estilo.conteiner}>
      <View style={estilo.daImagem}>
        <Image source={require('../assets/basket.jpg')} style={ estilo.header } resizeMode={'contain'} />
      </View>
      <View style={estilo.doTexto}>
        <Text style={estilo.texto}> 
Aqui você encontra nossos produtos e pode entrar em contato conosco. Delicie-se com nossos sabores ou fale com a gente para saber mais!
        </Text>
        <Pressable style={estilo.botao} onPress={()=>{navigation.navigate('Compre sua geleia')}}>
        COMPRE SUA GELEIA
        </Pressable>
        <Pressable style={estilo.botao} onPress={()=>{navigation.navigate('Contate-nos')}}>
          CONTATE-NOS
        </Pressable>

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
    marginTop: 30,
    height: height * 0.3,
    width: '100%',
    
  },

  header: {
    width: 400,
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
  },

  botao: {
    backgroundColor: '#E28700',
    color: 'white',
    fontSize: 20,
    fontFamily: 'arial',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 30,
    width: '70%',
    height: 50 ,
    padding: 7,
    paddingLeft: 30,
    paddingRight: 30,
    borderRadius: 50,
  },
  

})

export default Tela01;
