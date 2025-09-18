import React from 'react';
import {
  Text,
  SafeAreaView,
  StyleSheet,
  View,
  Pressable,
  StatusBar,
  Dimensions,
  Image,
  TextInput,
  Button,
} from 'react-native';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { useState } from 'react';

const { height } = Dimensions.get('window'); // Obtém a altura da tela

const Tela03 = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  return (
    <SafeAreaView style={estilo.conteiner}>
      <View style={estilo.doTitulo}>
       <Text style={estilo.texto}>Envie-nos uma mensagem :)</Text>
      </View>
      <View style={estilo.doTexto}>
        <View style={estilo.daImagem}>
          <Image
            source={require('../assets/morango.png')}
            style={estilo.header}
            resizeMode={'contain'}
          />
        </View>
        <TextInput
          style={[
            estilo.input,
            {
              borderTopLeftRadius: 50,
              borderTopRightRadius: 50,
              height: 60,
              paddingTop: 30,
            },
          ]}
          placeholder="Nome"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={[estilo.input, {
            borderRadius: 15,
            width: 478
          }]}
          placeholder="Email"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={estilo.textArea}
          placeholder="Mensagem"
          multiline
          numberOfLines={4}
          value={message}
          onChangeText={setMessage}
        />
        <Pressable style={estilo.botao} onPress={() => alert('Dados enviados!')}>
          ENVIAR
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

const estilo = StyleSheet.create({
  conteiner: {
    flex: 1,
    marginTop: StatusBar.currentHeight || 0,
    backgroundColor: '#fff',
  },

  input: {
    backgroundColor: 'rgba(212, 46, 0, 0.15)',
    color: '#230600',
    borderWidth: 1,
    borderColor: '#BF6C5C',
    padding: 10,
    paddingLeft: 50,
    marginBottom: 10,
    borderRadius: 10,
    width: 470,
    height: 50,
  },

  textArea: {
    backgroundColor: 'rgba(212, 46, 0, 0.15)',
    color: '#230600',
    borderWidth: 1,
    borderColor: '#BF6C5C',
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 50,
    paddingRight: 50,
    marginBottom: 10,
    borderRadius: 10,
    borderBottomLeftRadius: 300,
    borderBottomRightRadius: 300,
    height: 240,
    width: 472,
  },

  doTitulo: {
    marginTop: 0,
    marginBottom: 3,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },

  daImagem: {
    alignItems: 'center',
    height: height * 0.2,
    width: '100%',
  },

  header: {
    marginTop: 5,
    width: 380,
    height: '100%',
  },

  doTexto: {
    alignItems: 'center',
    flex: 1, // Permite que o elemento ocupe o espaço necessário
    justifyContent: 'flex-end', // Empurra para a parte inferior
  },

  botao: {
    backgroundColor: '#E28700',
    color: 'white',
    fontSize: 18,
    fontFamily: 'arial',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 30,
    width: 200,
    height: 40 ,
    padding: 7,
    paddingLeft: 30,
    paddingRight: 30,
    borderRadius: 50,
  },

  texto: {
    position: 'absolute',
    top: 40,
    fontSize: 20,
    textAlign: 'center',
  },
});

export default Tela03;
