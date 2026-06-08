import React, { useState } from 'react';
import { View, Text, ScrollView, Alert, SafeAreaView, StyleSheet, TouchableOpacity, } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
//import { useRouter } from 'expo-router';

import PrivacySection from './PrivacySection';
import ToggleOption from './ToggleOption';
import ActionButton from './ActionButton';
import ChangePasswordModal from './ChangePasswordModal';
import DeleteAccountModal from './DeleteAccountModal';
import ExportDataModal from './ExportDataModal';
import ConnectedDevicesModal from './ConnectedDevicesModal';
import { Device } from '../../../types';

const PrivacyAndSecurity = () => {
  const navigation = useNavigation();
  //  const router = useRouter();

  // Estados para os switches
  const [locationEnabled, setLocationEnabled] = useState(true);
  const [usageEnabled, setUsageEnabled] = useState(true);
  const [adsEnabled, setAdsEnabled] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [profileEnabled, setProfileEnabled] = useState(true);
  const [activityEnabled, setActivityEnabled] = useState(true);

  // Estados para os modais
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [exportModalVisible, setExportModalVisible] = useState(false);
  const [devicesModalVisible, setDevicesModalVisible] = useState(false);
  const [changePasswordModalVisible, setChangePasswordModalVisible] = useState(false);

  // Dados dos dispositivos conectados
  const [connectedDevices, setConnectedDevices] = useState<Device[]>([ // Use a interface Device aqui
    {
      id: 1,
      name: "iPhone 13 Pro",
      type: "Telemóvel",
      os: "iOS 16.2",
      location: "Maputo, Mozambique",
      lastActive: "Hoje, 10:30",
      current: true
    },
    {
      id: 2,
      name: "Samsung Galaxy S21",
      type: "Telemóvel",
      os: "Android 13",
      location: "Matola, Mozambique",
      lastActive: "Ontem, 18:45",
      current: false
    },
    {
      id: 3,
      name: "iPad Air",
      type: "Tablet",
      os: "iPadOS 16.1",
      location: "Maputo, Mozambique",
      lastActive: "3 dias atrás, 14:20",
      current: false
    }
  ]);

  // Função para remover dispositivo
  const removeDevice = (deviceId: number) => {
    Alert.alert(
      "Remover dispositivo",
      "Tem certeza de que deseja remover este dispositivo?",
      [
        {
          text: "Cancelar",
          style: "cancel"
        },
        {
          text: "Remover",
          onPress: () => {
            const updatedDevices = connectedDevices.filter(device => device.id !== deviceId);
            setConnectedDevices(updatedDevices);
            Alert.alert("Dispositivo removido com sucesso!");
          }
        }
      ]
    );
  };

  // Função para alterar senha
  const handleChangePassword = (oldPassword: string, newPassword: string, confirmPassword: string) => {
    if (newPassword !== confirmPassword) {
      Alert.alert("Erro", "As senhas não coincidem!");
      return;
    }

    // Aqui você implementaria a lógica real de alteração de senha
    Alert.alert("Sucesso", "Senha alterada com sucesso!");
    setChangePasswordModalVisible(false);
  };

  // Função para exportar dados
  const handleExportData = () => {
    Alert.alert('Solicitação de exportação de dados enviada. Em uma aplicação real, isso iniciaria o processo.');
    setExportModalVisible(false);
  };

  // Função para excluir conta
  const handleDeleteAccount = () => {
    Alert.alert('Sua conta será excluída. Em uma aplicação real, isso acionaria o processo de exclusão.');
    setDeleteModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <View style={styles.privacyContainer}>
          <Text style={styles.privacyTitle}>Privacidade e Segurança</Text>

          {/* Seção Controle de Dados */}
          <PrivacySection title="Controle de Dados" icon="shield">
            <Text style={styles.sectionContent}>
              Gerencie como seus dados são utilizados e compartilhados no ServiMoz.
            </Text>

            <ToggleOption
              title="Compartilhar dados de localização"
              description="Permitir que o ServiMoz use sua localização para recomendações personalizadas"
              value={locationEnabled}
              onValueChange={setLocationEnabled}
            />

            <ToggleOption
              title="Coleta de dados de uso"
              description="Permitir que coletemos dados anônimos para melhorar nossos serviços"
              value={usageEnabled}
              onValueChange={setUsageEnabled}
            />

            <ToggleOption
              title="Personalização de anúncios"
              description="Permitir anúncios personalizados com base em sua atividade"
              value={adsEnabled}
              onValueChange={setAdsEnabled}
            />
          </PrivacySection>

          {/* Seção Segurança da Conta */}
          <PrivacySection title="Segurança da Conta" icon="lock-closed">
            <ToggleOption
              title="Autenticação de dois fatores"
              description="Adicione uma camada extra de segurança à sua conta"
              value={twoFactorEnabled}
              onValueChange={setTwoFactorEnabled}
            />

            <ActionButton
              title="Alterar Senha"
              onPress={() => setChangePasswordModalVisible(true)}
            />

            <ActionButton
              title="Gerir dispositivos conectados"
              onPress={() => setDevicesModalVisible(true)}
            />
          </PrivacySection>

          {/* Seção Privacidade */}
          <PrivacySection title="Privacidade" icon="eye">
            <ToggleOption
              title="Perfil público"
              description="Tornar seu perfil visível para outros usuários"
              value={profileEnabled}
              onValueChange={setProfileEnabled}
            />

            <ToggleOption
              title="Mostrar atividades recentes"
              description="Compartilhar suas avaliações e check-ins publicamente"
              value={activityEnabled}
              onValueChange={setActivityEnabled}
            />
          </PrivacySection>

          {/* Seção Exportação de Dados */}
          <PrivacySection title="Exportação de Dados" icon="download">
            <Text style={styles.sectionContent}>
              Solicite uma cópia de todos os dados que temos sobre você.
            </Text>
            <ActionButton
              title="Solicitar Exportação de Dados"
              onPress={() => setExportModalVisible(true)}
            />
          </PrivacySection>

          {/* Seção Excluir Conta */}
          <PrivacySection title="Excluir Conta" icon="trash">
            <Text style={styles.sectionContent}>
              Exclua permanentemente sua conta e todos os dados associados a ela.
              Esta ação não pode ser desfeita.
            </Text>
            <ActionButton
              title="Excluir Minha Conta"
              onPress={() => setDeleteModalVisible(true)}
              isDelete={true}
            />
          </PrivacySection>
        </View>
      </ScrollView>

      <ChangePasswordModal
        visible={changePasswordModalVisible}
        onClose={() => setChangePasswordModalVisible(false)}
        onChangePassword={handleChangePassword}
      />

      <DeleteAccountModal
        visible={deleteModalVisible}
        onClose={() => setDeleteModalVisible(false)}
        onDelete={handleDeleteAccount}
      />

      <ExportDataModal
        visible={exportModalVisible}
        onClose={() => setExportModalVisible(false)}
        onExport={handleExportData}
      />

      <ConnectedDevicesModal
        visible={devicesModalVisible}
        onClose={() => setDevicesModalVisible(false)}
        devices={connectedDevices}
        onRemoveDevice={removeDevice}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 15,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#30B1B1',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30
  },
  privacyContainer: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    marginTop: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  privacyTitle: {
    fontSize: 24,
    color: '#30B1B1',
    marginBottom: 20,
    textAlign: 'center',
    paddingBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: '#f0f0f0',
  },
  sectionContent: {
    color: '#555',
    marginLeft: 30,
    marginBottom: 15,
  },
});

export default PrivacyAndSecurity;