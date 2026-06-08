// SearchBox.tsx
import React from 'react';
import { View, TextInput, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SearchBoxProps {
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
}

const SearchBox: React.FC<SearchBoxProps> = ({ value, onChangeText, placeholder = "Pesquisar..." }) => {
    return (
        <View style={styles.searchBox}>
            <Ionicons name="search" size={20} color="#30B1B1" style={styles.searchIcon} />
            <TextInput
                style={styles.searchInput}
                placeholder={placeholder}
                value={value}
                onChangeText={onChangeText}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    searchBox: {
        backgroundColor: 'white',
        borderRadius: 25,
        padding: 12,
        marginBottom: 25,
        flexDirection: 'row',
        alignItems: 'center',
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 3,
            },
            android: {
                elevation: 3,
            },
        }),
    },
    searchIcon: {
        marginRight: 10,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
    },
});

export default SearchBox;