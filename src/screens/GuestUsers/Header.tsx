import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface HeaderProps {
    onLogin: () => void;
    onRegister: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogin, onRegister }) => {
    return (
        <View style={styles.header}>
            <View style={styles.logo}>
                <View style={styles.logoIcon}>
                    <Ionicons name="location" size={24} color="white" />
                </View>
                <Text style={styles.logoText}>ServiMoz</Text>
            </View>
            <View style={styles.userActions}>
                <TouchableOpacity style={styles.loginButton} onPress={onLogin}>
                    <Text style={styles.loginButtonText}>Entrar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.registerButton} onPress={onRegister}>
                    <Text style={styles.registerButtonText}>Criar Conta</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        backgroundColor: 'white',
        elevation: 2,
    },
    logo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logoIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#2e86de',
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2e86de',
        marginLeft: 10,
    },
    userActions: {
        flexDirection: 'row',
    },
    loginButton: {
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#2e86de',
        marginRight: 10,
    },
    loginButtonText: {
        color: '#2e86de',
        fontWeight: '600',
    },
    registerButton: {
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#2e86de',
    },
    registerButtonText: {
        color: 'white',
        fontWeight: '600',
    },
});

export default Header;