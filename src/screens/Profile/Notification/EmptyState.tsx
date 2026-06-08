// components/EmptyState.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const EmptyState: React.FC = () => {
    return (
        <View style={styles.emptyState}>
            <Ionicons
                name="notifications-off-outline"
                size={60}
                color="#ddd"
                style={styles.emptyIcon}
            />
            <Text style={styles.emptyTitle}>Nenhuma notificação</Text>
            <Text style={styles.emptyDesc}>Suas notificações aparecerão aqui.</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    emptyState: {
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 40,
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
        textAlign: 'center',
    },
});

export default EmptyState;