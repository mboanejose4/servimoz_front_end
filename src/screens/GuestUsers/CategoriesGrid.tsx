import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Category } from './types';

interface CategoriesGridProps {
    categories: Category[];
    onCategoryPress: () => void;
}

const CategoriesGrid: React.FC<CategoriesGridProps> = ({ categories, onCategoryPress }) => {
    const renderCategory = ({ item }: { item: Category }) => (
        <TouchableOpacity style={styles.category} onPress={onCategoryPress}>
            <View style={styles.categoryIcon}>
                <MaterialIcons name={item.icon as any} size={24} color="#2e86de" />
            </View>
            <Text style={styles.categoryName}>{item.name}</Text>
        </TouchableOpacity>
    );

    return (
        <FlatList
            data={categories}
            renderItem={renderCategory}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
        />
    );
};

const styles = StyleSheet.create({
    categoriesList: {
        paddingHorizontal: 15,
        paddingBottom: 10,
    },
    category: {
        width: 80,
        alignItems: 'center',
        marginRight: 15,
    },
    categoryIcon: {
        width: 60,
        height: 60,
        borderRadius: 15,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
    },
    categoryName: {
        marginTop: 8,
        fontSize: 12,
        textAlign: 'center',
    },
});

export default CategoriesGrid;