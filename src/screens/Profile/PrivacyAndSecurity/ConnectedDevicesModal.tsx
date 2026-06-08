import React from 'react';
import { View, Text, Modal, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ConnectedDevicesModalProps } from '../../../types';
import DeviceItem from './DeviceItem';



const ConnectedDevicesModal = ({ visible, onClose, devices, onRemoveDevice }: ConnectedDevicesModalProps) => {
  const renderDevicesList = () => {
    if (devices.length === 0) {
      return (
        <View style={styles.noDevices}>
          <Ionicons name="laptop" size={50} color="#ddd" />
          <Text style={styles.noDevicesText}>Nenhum dispositivo conectado</Text>
          <Text style={styles.noDevicesSubText}>
            Você não tem dispositivos conectados à sua conta no momento.
          </Text>
        </View>
      );
    }
    
    return devices.map(device => (
      <DeviceItem 
        key={device.id} 
        device={device} 
        onRemove={onRemoveDevice}
      />
    ));
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modal, styles.devicesModal]}>
          <Text style={styles.modalTitle}>Dispositivos Conectados</Text>
          <Text style={styles.modalText}>
            Gerencie os dispositivos que têm acesso à sua conta. Se você não 
            reconhece algum dispositivo, remova-o imediatamente.
          </Text>
          
          <ScrollView style={styles.devicesList}>
            {renderDevicesList()}
          </ScrollView>
          
          <View style={styles.modalButtons}>
            <TouchableOpacity
              style={[styles.modalBtn, styles.modalBtnCancel]}
              onPress={onClose}
            >
              <Text style={styles.modalBtnCancelText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modal: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 5,
  },
  devicesModal: {
    maxWidth: 500,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 20,
    marginBottom: 15,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  modalText: {
    marginBottom: 20,
    lineHeight: 20,
    textAlign: 'center',
  },
  devicesList: {
    marginVertical: 15,
    maxHeight: 300,
  },
  noDevices: {
    alignItems: 'center',
    padding: 30,
  },
  noDevicesText: {
    fontSize: 18,
    color: '#888',
    marginTop: 15,
    marginBottom: 10,
  },
  noDevicesSubText: {
    textAlign: 'center',
    color: '#888',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  modalBtn: {
    padding: 12,
    borderRadius: 8,
    minWidth: 100,
    alignItems: 'center',
  },
  modalBtnCancel: {
    backgroundColor: '#f0f0f0',
  },
  modalBtnCancelText: {
    color: '#333',
    fontWeight: '600',
  },
});

export default ConnectedDevicesModal;