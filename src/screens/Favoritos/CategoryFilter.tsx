import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, TouchableWithoutFeedback, StyleSheet, Dimensions } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Ionicons } from '@expo/vector-icons';

interface CategoryFilterProps {
    selectedCategory: string;
    onCategoryChange: (category: string) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ selectedCategory, onCategoryChange }) => {
    const [showModal, setShowModal] = useState(false);

    const handleCategoryChange = (category: string) => {
        onCategoryChange(category);
        setShowModal(false);
    };

    return (
        <View style={styles.filterSection}>
            <Text style={styles.filterLabel}>Filtrar por categoria:</Text>
            <TouchableOpacity
                style={styles.categorySelector}
                onPress={() => setShowModal(true)}
            >
                <Text style={styles.categorySelectorText}>
                    {selectedCategory === 'all' ? 'Todos' : selectedCategory}
                </Text>
                <Ionicons name="chevron-down" size={20} color="#555" />
            </TouchableOpacity>

            <Modal
                visible={showModal}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setShowModal(false)}
            >
                <TouchableWithoutFeedback onPress={() => setShowModal(false)}>
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalContent}>
                            <Text style={styles.modalTitle}>Selecionar Categoria</Text>
                            <View style={styles.pickerContainer}>
                                <Picker
                                    selectedValue={selectedCategory}
                                    onValueChange={handleCategoryChange}
                                >
                                    <Picker.Item label="Todos" value="all" />
                                    <Picker.Item label="Hospitais" value="Saúde" />
                                    <Picker.Item label="Alimentação" value="Alimentação" />
                                    <Picker.Item label="Comércio" value="Comércio" />
                                    <Picker.Item label="Parques" value="Parques" />
                                    <Picker.Item label="Educação" value="Educação" />
                                    <Picker.Item label="Governo" value="Governo" />
                                </Picker>
                            </View>
                        </View>
                    </View>
                </TouchableWithoutFeedback>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    filterSection: {
        marginBottom: 20,
    },
    filterLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#555',
        marginBottom: 10,
    },
    categorySelector: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 25,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    categorySelectorText: {
        fontSize: 16,
        color: '#333',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: 'white',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
        minHeight: Dimensions.get('window').height * 0.4,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center',
    },
    pickerContainer: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 10,
        overflow: 'hidden',
        marginBottom: 20,
    },
});

export default CategoryFilter;