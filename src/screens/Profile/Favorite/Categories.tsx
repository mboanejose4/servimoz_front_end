// components/Categories.tsx
import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';

interface CategoriesProps {
    categories: string[];
    selectedCategory: string;
    onSelectCategory: (category: string) => void;
}

export const Categories: React.FC<CategoriesProps> = ({
    categories,
    selectedCategory,
    onSelectCategory
}) => (
    <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
    >
        {categories.map((category, index) => (
            <TouchableOpacity
                key={index}
                style={[
                    styles.categoryChip,
                    selectedCategory === category && styles.activeCategoryChip
                ]}
                onPress={() => onSelectCategory(category)}
            >
                <Text style={[
                    styles.categoryText,
                    selectedCategory === category && styles.activeCategoryText
                ]}>
                    {category}
                </Text>
            </TouchableOpacity>
        ))}
    </ScrollView>
);

const styles = StyleSheet.create({
    categoriesContainer: {
        paddingHorizontal: 15,
        marginBottom: 15,
    },
    categoryChip: {
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#e0e0e0',
        marginRight: 10,
    },
    activeCategoryChip: {
        backgroundColor: '#2e86de',
        borderColor: '#2e86de',
    },
    categoryText: {
        fontSize: 14,
        color: '#333',
    },
    activeCategoryText: {
        color: 'white',
    },
});