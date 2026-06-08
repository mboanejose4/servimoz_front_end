// FilterModal.tsx
import React from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FilterOption } from './types';

interface FilterModalProps {
    visible: boolean;
    selectedFilter: FilterOption;
    onClose: () => void;
    onFilterSelect: (filter: FilterOption) => void;
    onApply: () => void;
}

const FilterModal: React.FC<FilterModalProps> = ({
    visible,
    selectedFilter,
    onClose,
    onFilterSelect,
    onApply,
}) => {
    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="fade"
            onRequestClose={onClose}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Filtrar Avaliações</Text>
                        <TouchableOpacity onPress={onClose}>
                            <Ionicons name="close" size={24} color="#999" />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.filterOptions}>
                        <TouchableOpacity
                            style={styles.filterOption}
                            onPress={() => onFilterSelect('all')}
                        >
                            <Ionicons
                                name={selectedFilter === 'all' ? "radio-button-on" : "radio-button-off"}
                                size={20}
                                color="#30B1B1"
                            />
                            <Text style={styles.filterOptionText}>Todas as avaliações</Text>
                        </TouchableOpacity>

                        {[5, 4, 3, 2, 1].map(rating => (
                            <TouchableOpacity
                                key={rating}
                                style={styles.filterOption}
                                onPress={() => onFilterSelect(rating.toString() as FilterOption)}
                            >
                                <Ionicons
                                    name={selectedFilter === rating.toString() ? "radio-button-on" : "radio-button-off"}
                                    size={20}
                                    color="#30B1B1"
                                />
                                <Text style={styles.filterOptionText}>
                                    {'⭐'.repeat(rating)} {rating} estrelas
                                </Text>
                            </TouchableOpacity>
                        ))}

                        <TouchableOpacity
                            style={styles.filterOption}
                            onPress={() => onFilterSelect('withPhotos')}
                        >
                            <Ionicons
                                name={selectedFilter === 'withPhotos' ? "radio-button-on" : "radio-button-off"}
                                size={20}
                                color="#30B1B1"
                            />
                            <Text style={styles.filterOptionText}>Com fotos</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.modalActions}>
                        <TouchableOpacity
                            style={[styles.modalButton, styles.cancelButton]}
                            onPress={onClose}
                        >
                            <Text style={styles.cancelButtonText}>Cancelar</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.modalButton, styles.applyButton]}
                            onPress={onApply}
                        >
                            <Text style={styles.applyButtonText}>Aplicar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: 'white',
        width: '100%',
        borderRadius: 15,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 5,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    filterOptions: {
        marginBottom: 20,
    },
    filterOption: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    filterOptionText: {
        marginLeft: 8,
        fontSize: 16,
    },
    modalActions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    modalButton: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        marginLeft: 10,
    },
    cancelButton: {
        backgroundColor: '#f0f0f0',
    },
    cancelButtonText: {
        color: '#666',
    },
    applyButton: {
        backgroundColor: '#30B1B1',
    },
    applyButtonText: {
        color: 'white',
    },
});

export default FilterModal;