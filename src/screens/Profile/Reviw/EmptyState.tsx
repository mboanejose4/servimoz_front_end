// EmptyState.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface EmptyStateProps {
    onExplore: () => void;
}

const EmptyState: React.FC<EmptyStateProps> = ({ onExplore }) => {
    return (
        <View style={styles.emptyState}>
            <Ionicons name="star-outline" size={60} color="#ddd" style={styles.emptyIcon} />
            <Text style={styles.emptyTitle}>Nenhuma avaliação encontrada</Text>
            <Text style={styles.emptyDesc}>
                Você ainda não fez avaliações ou os filtros aplicados não retornaram resultados.
            </Text>
            <TouchableOpacity style={styles.exploreButton} onPress={onExplore}>
                <Text style={styles.exploreButtonText}>Explorar Locais</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    emptyState: {
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 40,
        margin: 15,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    emptyIcon: {
        marginBottom: 15,
    },
    emptyTitle: {
        fontSize: 18,
        color: '#666',
        marginBottom: 10,
        textAlign: 'center',
    },
    emptyDesc: {
        fontSize: 14,
        color: '#888',
        marginBottom: 20,
        textAlign: 'center',
    },
    exploreButton: {
        backgroundColor: '#30B1B1',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
    },
    exploreButtonText: {
        color: 'white',
        fontSize: 14,
    },
});

export default EmptyState;