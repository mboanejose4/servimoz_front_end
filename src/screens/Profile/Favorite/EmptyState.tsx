// components/EmptyState.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface EmptyStateProps {
    onExplore: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onExplore }) => (
    <View style={styles.emptyState}>
        <Ionicons name="heart" size={60} color="#e0e0e0" />
        <Text style={styles.emptyTitle}>Nenhum local favorito</Text>
        <Text style={styles.emptyText}>
            Você ainda não adicionou nenhum local aos seus favoritos. Comece a explorar e salve seus lugares preferidos!
        </Text>
        <TouchableOpacity
            style={styles.exploreButton}
            onPress={onExplore}
        >
            <Text style={styles.exploreButtonText}>Explorar Locais</Text>
        </TouchableOpacity>
    </View>
);

const styles = StyleSheet.create({
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 40,
        backgroundColor: 'white',
        borderRadius: 15,
        margin: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 15,
        elevation: 5,
    },
    emptyTitle: {
        fontSize: 20,
        color: '#7f8c8d',
        marginVertical: 15,
        fontWeight: 'bold',
    },
    emptyText: {
        fontSize: 14,
        color: '#95a5a6',
        textAlign: 'center',
        marginBottom: 30,
        lineHeight: 20,
    },
    exploreButton: {
        backgroundColor: '#2e86de',
        paddingHorizontal: 30,
        paddingVertical: 12,
        borderRadius: 30,
        shadowColor: '#2e86de',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 5,
    },
    exploreButtonText: {
        color: 'white',
        fontWeight: '600',
    },
});