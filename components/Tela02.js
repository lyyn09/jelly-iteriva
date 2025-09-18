import React from 'react';
import { Text, SafeAreaView, StyleSheet, View, Pressable, FlatList, StatusBar, Dimensions, Image, ScrollView } from 'react-native';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { list } from '../types/data';
import { ProductItem } from './product-item';

const { height } = Dimensions.get('window'); // Obtém a altura da tela

const Tela02=()=> {
  return(
    <SafeAreaView style={estilo.conteiner}>
      <ScrollView>
        <FlatList
            data={list} //API é coisa de tchola mas eu tava tentando usa (isso fez eu perde o tempo de finaliza o codigo)
            renderItem={({ item }) => <ProductItem product={item} />}
            keyExtractor={item => item.id.toString()}
          />
      </ScrollView>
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

})

export default Tela02;
