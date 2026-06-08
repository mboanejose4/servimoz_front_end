// FilterOptions.tsx
import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { FilterOption } from './types';

interface FilterOptionsProps {
    selectedFilter: FilterOption;
    onFilterSelect: (filter: FilterOption) => void;
}

const FilterOptions: React.FC<FilterOptionsProps> = ({ selectedFilter, onFilterSelect }) => {
    const filters = [
        { key: 'all' as FilterOption, label: 'Todas' },
        { key: 'today' as FilterOption, label: 'Hoje' },
        { key: 'week' as FilterOption, label: 'Esta semana' },
        { key: 'month' as FilterOption, label: 'Este mês' },
        { key: 'restaurants' as FilterOption, label: 'Restaurantes' },
        { key: 'hotels' as FilterOption, label: 'Hotéis' },
        { key: 'stores' as FilterOption, label: 'Lojas' },
        { key: 'services' as FilterOption, label: 'Serviços' },
    ];

    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filterOptionsContainer}
        >
            {filters.map((filter) => (
                <TouchableOpacity
                    key={filter.key}
                    style={[styles.filterOption, selectedFilter === filter.key && styles.filterOptionActive]}
                    onPress={() => onFilterSelect(filter.key)}
                >
                    <Text style={[styles.filterOptionText, selectedFilter === filter.key && styles.filterOptionTextActive]}>
                        {filter.label}
                    </Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    filterOptionsContainer: {
        marginBottom: 20,
        paddingHorizontal: 15,
    },
    filterOption: {
        backgroundColor: 'white',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 10,
        borderWidth: 1,
        borderColor: '#eee',
        height: 45,
        marginBottom: 25
    },
    filterOptionActive: {
        backgroundColor: '#30B1B1',
        borderColor: '#30B1B1',
    },
    filterOptionText: {
        fontSize: 14,
        color: '#666',
    },
    filterOptionTextActive: {
        color: 'white',
    },
});

export default FilterOptions;