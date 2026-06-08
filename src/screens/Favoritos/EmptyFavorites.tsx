import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface EmptyFavoritesProps {
    onExplorePress?: () => void;
}

const EmptyFavorites: React.FC<EmptyFavoritesProps> = ({ onExplorePress }) => {
    return (
        <View style={styles.emptyState}>
            <Ionicons name="heart-outline" size={64} color="#ddd" />
            <Text style={styles.emptyStateTitle}>Nenhum favorito encontrado</Text>
            <Text style={styles.emptyStateText}>Não há itens favoritados nesta categoria.</Text>
            <TouchableOpacity style={styles.exploreButton} onPress={onExplorePress}>
                <Text style={styles.exploreButtonText}>Explorar locais</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 40,
    },
    emptyStateTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#888',
        marginTop: 15,
        marginBottom: 10,
    },
    emptyStateText: {
        fontSize: 14,
        color: '#888',
        textAlign: 'center',
        marginBottom: 20,
    },
    exploreButton: {
        backgroundColor: '#30B1B1',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 25,
    },
    exploreButtonText: {
        color: 'white',
        fontWeight: 'bold',
    },
});

export default EmptyFavorites;