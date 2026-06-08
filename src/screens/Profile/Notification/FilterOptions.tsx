// components/FilterOptions.tsx
import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { FilterOption } from './types';

interface FilterOptionsProps {
    selectedFilter: FilterOption;
    onFilterChange: (filter: FilterOption) => void;
}

const FilterOptions: React.FC<FilterOptionsProps> = ({
    selectedFilter,
    onFilterChange,
}) => {
    const filters: { label: string; value: FilterOption }[] = [
        { label: 'Todas', value: 'all' },
        { label: 'Não lidas', value: 'unread' },
        { label: 'Sistema', value: 'system' },
        { label: 'Promoções', value: 'promotion' },
        { label: 'Atualizações', value: 'update' },
    ];

    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filterOptionsContainer}
        >
            {filters.map((filter) => (
                <TouchableOpacity
                    key={filter.value}
                    style={[
                        styles.filterOption,
                        selectedFilter === filter.value && styles.filterOptionActive,
                    ]}
                    onPress={() => onFilterChange(filter.value)}
                >
                    <Text
                        style={[
                            styles.filterOptionText,
                            selectedFilter === filter.value && styles.filterOptionTextActive,
                        ]}
                    >
                        {filter.label}
                    </Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    filterOptionsContainer: {
        paddingHorizontal: 15,
        height: 40,
    },
    filterOption: {
        backgroundColor: 'white',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 10,
        borderWidth: 1,
        borderColor: '#eee',
        height: 40,
        justifyContent: 'center',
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