// components/SearchAndFilter.tsx
import React from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SearchAndFilterProps {
    searchTerm: string;
    onSearchChange: (text: string) => void;
}

export const SearchAndFilter: React.FC<SearchAndFilterProps> = ({
    searchTerm,
    onSearchChange
}) => (
    <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
            <Ionicons name="search" size={16} color="#888" style={styles.searchIcon} />
            <TextInput
                placeholder="Pesquisar..."
                style={styles.searchInput}
                value={searchTerm}
                onChangeText={onSearchChange}
            />
        </View>

        <TouchableOpacity style={styles.filterButton}>
            <Ionicons name="filter" size={16} color="#30B1B1" />
            <Text style={styles.filterText}>Filtrar</Text>
        </TouchableOpacity>
    </View>
);

const styles = StyleSheet.create({
    searchContainer: {
        flexDirection: 'row',
        paddingHorizontal: 15,
        marginBottom: 15,
    },
    searchBox: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 25,
        paddingHorizontal: 15,
        marginRight: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 3,
    },
    searchIcon: {
        marginRight: 10,
    },
    searchInput: {
        flex: 1,
        height: 45,
    },
    filterButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 25,
        paddingHorizontal: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 3,
    },
    filterText: {
        marginLeft: 5,
        color: '#30B1B1',
    },
});