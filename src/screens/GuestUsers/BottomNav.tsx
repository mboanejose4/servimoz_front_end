import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface BottomNavProps {
    onShowGuestMessage: () => void;
    onOpenLogin: () => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ onShowGuestMessage, onOpenLogin }) => {
    return (
        <View style={styles.bottomNav}>
            <TouchableOpacity style={styles.navItem}>
                <Ionicons name="home" size={24} color="#2e86de" />
                <Text style={[styles.navText, styles.navTextActive]}>Início</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.navItem} onPress={onShowGuestMessage}>
                <Ionicons name="map" size={24} color="#888" />
                <Text style={styles.navText}>Mapa</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.navItem} onPress={onShowGuestMessage}>
                <Ionicons name="heart" size={24} color="#888" />
                <Text style={styles.navText}>Favoritos</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.navItem} onPress={onOpenLogin}>
                <Ionicons name="person" size={24} color="#888" />
                <Text style={styles.navText}>Perfil</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    bottomNav: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: 'white',
        paddingVertical: 10,
        borderTopWidth: 1,
        borderTopColor: '#eee',
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
    navItem: {
        alignItems: 'center',
    },
    navText: {
        fontSize: 12,
        color: '#888',
        marginTop: 4,
    },
    navTextActive: {
        color: '#2e86de',
    },
});

export default BottomNav;