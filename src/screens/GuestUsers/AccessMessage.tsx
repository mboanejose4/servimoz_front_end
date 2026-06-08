import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface AccessMessageProps {
    onRegister: () => void;
}

const AccessMessage: React.FC<AccessMessageProps> = ({ onRegister }) => {
    return (
        <View style={styles.accessMessage}>
            <Text style={styles.accessTitle}>Acesso Exclusivo para Membros</Text>
            <Text style={styles.accessDescription}>
                Para desfrutar de todos os serviços disponíveis, você precisa criar uma conta gratuita.
            </Text>
            <TouchableOpacity style={styles.accessButton} onPress={onRegister}>
                <Text style={styles.accessButtonText}>Criar Conta Agora</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    accessMessage: {
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 20,
        margin: 15,
        alignItems: 'center',
        elevation: 2,
    },
    accessTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2e86de',
        marginBottom: 10,
        textAlign: 'center',
    },
    accessDescription: {
        fontSize: 14,
        color: '#666',
        marginBottom: 15,
        textAlign: 'center',
    },
    accessButton: {
        backgroundColor: '#2e86de',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
    },
    accessButtonText: {
        color: 'white',
        fontWeight: '600',
    },
});

export default AccessMessage;