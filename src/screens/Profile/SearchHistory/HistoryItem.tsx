// HistoryItem.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SearchHistoryItem } from './types';

interface HistoryItemProps {
    item: SearchHistoryItem;
    onRepeat: (query: string) => void;
    onDelete: (id: number) => void;
    formatTime: (timestamp: string) => string;
}

const HistoryItem: React.FC<HistoryItemProps> = ({ item, onRepeat, onDelete, formatTime }) => {
    return (
        <View style={styles.historyItem}>
            <View style={styles.searchIcon}>
                <Ionicons name="search" size={20} color="#30B1B1" />
            </View>
            <View style={styles.searchDetails}>
                <Text style={styles.searchQuery}>{item.query}</Text>
                <View style={styles.searchInfo}>
                    <View style={styles.searchTime}>
                        <Ionicons name="time-outline" size={12} color="#666" />
                        <Text style={styles.infoText}>{formatTime(item.timestamp)}</Text>
                    </View>
                    <View style={styles.searchLocation}>
                        <Ionicons name="location-outline" size={12} color="#666" />
                        <Text style={styles.infoText}>{item.location}</Text>
                    </View>
                </View>
            </View>
            <View style={styles.searchActions}>
                <TouchableOpacity
                    style={styles.searchAction}
                    onPress={() => onRepeat(item.query)}
                >
                    <Ionicons name="repeat-outline" size={20} color="#999" />
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.searchAction, styles.deleteAction]}
                    onPress={() => onDelete(item.id)}
                >
                    <Ionicons name="trash-outline" size={20} color="#e74c3c" />
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    historyItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 15,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    searchIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#eaf0ff',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    searchDetails: {
        flex: 1,
    },
    searchQuery: {
        fontWeight: '500',
        marginBottom: 5,
        color: '#333',
    },
    searchInfo: {
        flexDirection: 'row',
    },
    searchTime: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 15,
    },
    searchLocation: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    infoText: {
        fontSize: 12,
        color: '#666',
        marginLeft: 4,
    },
    searchActions: {
        flexDirection: 'row',
    },
    searchAction: {
        padding: 5,
        marginLeft: 5,
    },
    deleteAction: {},
});

export default HistoryItem;