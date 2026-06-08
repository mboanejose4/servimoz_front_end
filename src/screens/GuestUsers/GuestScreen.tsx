import React from 'react';
import { View, Text, ScrollView, Alert, StyleSheet } from 'react-native';
import Header from './Header';
import SlideShow from './SlideShow';
import AccessMessage from './AccessMessage';
import CategoriesGrid from './CategoriesGrid';
import ServiceList from './ServiceList';
import GuestOverlay from './GuestOverlay';
import BottomNav from './BottomNav';
import { slides, categories, featuredServices } from './types';

const OnboardingScreen: React.FC = () => {
    const openLogin = () => {
        Alert.alert('Redirecionamento', 'Redirecionando para a tela de login...');
    };

    const openRegister = () => {
        Alert.alert('Redirecionamento', 'Redirecionando para a tela de registro...');
    };

    const showGuestMessage = () => {
        Alert.alert(
            'Acesso Restrito',
            'Para acessar este recurso, você precisa criar uma conta ou fazer login.',
            [
                { text: 'Fazer Login', onPress: openLogin },
                { text: 'Criar Conta', onPress: openRegister },
                { text: 'Cancelar', style: 'cancel' },
            ]
        );
    };

    return (
        <View style={styles.container}>
            <Header onLogin={openLogin} onRegister={openRegister} />

            <ScrollView style={styles.content}>
                <SlideShow slides={slides} />

                <AccessMessage onRegister={openRegister} />

                <Text style={styles.sectionTitle}>Categorias de Serviços</Text>
                <CategoriesGrid categories={categories} onCategoryPress={showGuestMessage} />

                <Text style={styles.sectionTitle}>Serviços em Destaque</Text>
                <GuestOverlay onRegister={openRegister}>
                    <ServiceList services={featuredServices} onServicePress={showGuestMessage} />
                </GuestOverlay>
            </ScrollView>

            <BottomNav onShowGuestMessage={showGuestMessage} onOpenLogin={openLogin} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    content: {
        flex: 1,
        paddingBottom: 70,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginHorizontal: 15,
        marginBottom: 15,
    },
});

export default OnboardingScreen;