// components/CategoryItem.tsx
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Category } from '../../types/index';

interface CategoryItemProps {
    item: Category;
    onPress?: () => void;
    isSelected?: boolean;
}

const CategoryItem: React.FC<CategoryItemProps> = ({ item, onPress, isSelected = false }) => {
    return (
        <TouchableOpacity style={styles.category} onPress={onPress}>
            <View style={[styles.categoryIcon, isSelected && styles.selectedCategoryIcon]}>
                <MaterialIcons
                    name={item.icon as any}
                    size={24}
                    color={isSelected ? 'white' : '#30B1B1'}
                />
            </View>
            <Text style={[styles.categoryText, isSelected && styles.selectedCategoryText]}>
                {item.name}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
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
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    selectedCategoryIcon: {
        backgroundColor: '#30B1B1',
    },
    categoryText: {
        marginTop: 8,
        fontSize: 12,
        color: '#333',
        textAlign: 'center',
    },
    selectedCategoryText: {
        color: '#30B1B1',
        fontWeight: 'bold',
    },
});

export default CategoryItem;