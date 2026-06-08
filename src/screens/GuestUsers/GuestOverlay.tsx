import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GuestOverlayProps } from '../../types/index';



const GuestOverlay: React.FC<GuestOverlayProps> = ({ onRegister, children }) => {
    return (
        <View style={styles.guestOverlay}>
            <View style={styles.overlayContent}>
                <Ionicons name="lock-closed" size={32} color="#2e86de" />
                <Text style={styles.overlayTitle}>Crie uma conta para ver serviços disponíveis</Text>
                <Text style={styles.overlayDescription}>
                    Toque aqui para se registrar e acessar todos os serviços
                </Text>
            </View>
            <TouchableOpacity style={styles.overlayButton} onPress={onRegister}>
                {children}
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    guestOverlay: {
        margin: 15,
        borderRadius: 15,
        overflow: 'hidden',
    },
    overlayContent: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255,255,255,0.9)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1,
        padding: 20,
    },
    overlayTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2e86de',
        marginTop: 10,
        textAlign: 'center',
    },
    overlayDescription: {
        fontSize: 14,
        color: '#666',
        marginTop: 5,
        textAlign: 'center',
    },
    overlayButton: {
        opacity: 0.3,
    },
});

export default GuestOverlay;