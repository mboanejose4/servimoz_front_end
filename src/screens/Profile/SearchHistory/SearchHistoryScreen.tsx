// SearchHistoryScreen.tsx
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import FilterOptions from './FilterOptions';
import HistoryList from './HistoryList';
import EmptyState from './EmptyState';
import ClearHistoryModal from './ClearHistoryModal';
import { SearchHistoryItem, FilterOption } from './types';

const SearchHistoryScreen: React.FC = () => {
    const navigation = useNavigation();
    const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>([
        {
            id: 1,
            query: "Restaurantes em Maputo",
            category: "Restaurante",
            timestamp: "2023-10-15T14:30:00",
            location: "Maputo, Moçambique"
        },
        {
            id: 2,
            query: "Hotel à beira-mar",
            category: "Hotel",
            timestamp: "2023-10-15T12:15:00",
            location: "Matola, Moçambique"
        },
        {
            id: 3,
            query: "Mecânico automóvel",
            category: "Serviço",
            timestamp: "2023-10-14T16:45:00",
            location: "Maputo, Moçambique"
        },
        {
            id: 4,
            query: "Supermercado aberto agora",
            category: "Mercado",
            timestamp: "2023-10-14T10:20:00",
            location: "Sua localização atual"
        },
        {
            id: 5,
            query: "Praias perto de mim",
            category: "Atração",
            timestamp: "2023-10-13T09:30:00",
            location: "Inhambane, Moçambique"
        },
        {
            id: 6,
            query: "Loja de eletrônicos",
            category: "Loja",
            timestamp: "2023-10-12T15:40:00",
            location: "Maputo, Moçambique"
        },
        {
            id: 7,
            query: "Farmácia de plantão",
            category: "Saúde",
            timestamp: "2023-10-11T20:15:00",
            location: "Sua localização atual"
        },
        {
            id: 8,
            query: "Centro comercial",
            category: "Shopping",
            timestamp: "2023-10-10T13:25:00",
            location: "Maputo, Moçambique"
        }
    ]);

    const [clearModalVisible, setClearModalVisible] = useState(false);
    const [selectedFilter, setSelectedFilter] = useState<FilterOption>('all');
    const [filteredHistory, setFilteredHistory] = useState<SearchHistoryItem[]>(searchHistory);

    // Função para formatar a hora
    const formatTime = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    };

    // Aplicar filtro
    const applyFilter = (filter: FilterOption) => {
        let result = searchHistory;

        if (filter === 'today') {
            const today = new Date().toDateString();
            result = searchHistory.filter(item => new Date(item.timestamp).toDateString() === today);
        } else if (filter === 'week') {
            const oneWeekAgo = new Date();
            oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
            result = searchHistory.filter(item => new Date(item.timestamp) >= oneWeekAgo);
        } else if (filter === 'month') {
            const oneMonthAgo = new Date();
            oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
            result = searchHistory.filter(item => new Date(item.timestamp) >= oneMonthAgo);
        } else if (filter !== 'all') {
            const categoryMap: Record<string, string> = {
                'restaurants': 'Restaurante',
                'hotels': 'Hotel',
                'stores': 'Loja',
                'services': 'Serviço'
            };
            result = searchHistory.filter(item => item.category === categoryMap[filter]);
        }

        setFilteredHistory(result);
        setSelectedFilter(filter);
    };

    // Função para repetir uma busca
    const repeatSearch = (query: string) => {
        Alert.alert('Repetir busca', `Buscando: ${query}`);
    };

    // Função para excluir uma busca individual
    const deleteSearch = (id: number) => {
        const newHistory = searchHistory.filter(item => item.id !== id);
        setSearchHistory(newHistory);

        // Reaplicar o filtro atual
        applyFilter(selectedFilter);
    };

    // Função para limpar todo o histórico
    const clearAllHistory = () => {
        setSearchHistory([]);
        setFilteredHistory([]);
        setClearModalVisible(false);
    };

    const handleExplorePress = () => {
        navigation.navigate('Explore');
    };

    return (
        <SafeAreaView style={styles.container}>
            <TouchableOpacity
                style={styles.backButton}
                onPress={() => navigation.goBack()}
            >
                <Ionicons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>

            {/* Page Title */}
            <View style={styles.pageTitle}>
                <Text style={styles.pageTitleText}>Histórico de Buscas</Text>
                <TouchableOpacity
                    style={[styles.actionButton, styles.deleteButton]}
                    onPress={() => setClearModalVisible(true)}
                >
                    <Ionicons name="trash-outline" size={16} color="#e74c3c" />
                    <Text style={[styles.actionButtonText, { color: '#e74c3c' }]}>Limpar</Text>
                </TouchableOpacity>
            </View>

            {/* Filter Options */}
            <FilterOptions
                selectedFilter={selectedFilter}
                onFilterSelect={applyFilter}
            />

            {/* History List */}
            {filteredHistory.length === 0 ? (
                <EmptyState onExplore={handleExplorePress} />
            ) : (
                <HistoryList
                    data={filteredHistory}
                    onRepeat={repeatSearch}
                    onDelete={deleteSearch}
                    formatTime={formatTime}
                />
            )}

            {/* Clear History Modal */}
            <ClearHistoryModal
                visible={clearModalVisible}
                onClose={() => setClearModalVisible(false)}
                onConfirm={clearAllHistory}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    backButton: {
        position: 'absolute',
        top: 35,
        left: 15,
        zIndex: 10,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#30B1B1',
        justifyContent: 'center',
        alignItems: 'center',
    },
    pageTitle: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 15,
        marginBottom: 15,
        paddingTop: 95,
    },
    pageTitleText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f0f0f0',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
    },
    actionButtonText: {
        marginLeft: 5,
        fontSize: 14,
    },
    deleteButton: {},
});

export default SearchHistoryScreen;