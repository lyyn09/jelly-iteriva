import { View, Text, Image, Button, StyleSheet, Modal, TouchableOpacity, Pressable } from 'react-native';
import { useState } from 'react';
import { Product } from '../types/Product';

export const ProductItem = (props: { product: Product }) => {
  const [modalVisible, setModalVisible] = useState(false);

  const abrirModal = () => {
    setModalVisible(true);
  };

  const fecharModal = () => {
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: props.product.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{props.product.name}</Text>
        <Text style={styles.price}>R${props.product.price}.90</Text>
        <Pressable style={styles.botao} onPress={abrirModal}>COMPRAR</Pressable>
      </View>
      
      <Modal visible={modalVisible} transparent={false} animationType="fade" onRequestClose={fecharModal}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Image source={{ uri: props.product.image }} style={styles.modalImage} />
            <Text style={styles.modalTitle}>{props.product.name}</Text>
            <Text style={styles.modalDesc}>{props.product.desc}</Text>
            
            <TouchableOpacity onPress={fecharModal} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};
//isso aqui ta disfarçando a porquice do codigo bem até
const styles = StyleSheet.create({
  botao: {
    backgroundColor: '#E28700',
    color: 'white',
    fontFamily: 'arial',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 10,
    width: '100%',
    padding: 7,
    paddingLeft: 30,
    paddingRight: 30,
    borderRadius: 7,
  },
  container: {
    flexDirection: 'row',
    marginBottom: 20,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 5,
  },
  image: {
    width: 130,
    height: 100,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
  },
  info: {
    flex: 1,
    marginLeft: 8,
    paddingRight: 16,
    paddingVertical: 10,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 19,
    marginBottom: 5,
  },
  price: {
    color: '#e53935',
    marginBottom: 10,
    fontSize: 16,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    width: '80%',
  },
  modalImage: {
    width: 200,
    height: 150,
    marginBottom: 15,
    borderRadius: 10,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalDesc: {
    fontSize: 16,
    marginBottom: 15,
    textAlign: 'center',
    color: '#333',
  },
  closeButton: {
    backgroundColor: '#e53935',
    padding: 10,
    borderRadius: 10,
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
