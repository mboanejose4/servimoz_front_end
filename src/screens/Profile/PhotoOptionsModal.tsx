import React from 'react';
import { Modal, TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface PhotoOptionsModalProps {
    visible: boolean;
    onClose: () => void;
    options: Array<{
        icon: string;
        text: string;
        onPress: () => void;
    }>;
}

const PhotoOptionsModal: React.FC<PhotoOptionsModalProps> = ({
    visible,
    onClose,
    options
}) => {
    return (
        <Modal
            transparent={true}
            visible={visible}
            animationType="fade"
            onRequestClose={onClose}
        >
            <TouchableOpacity
                style={styles.modalOverlay}
                activeOpacity={1}
                onPress={onClose}
            >
                <View style={styles.photoOptionsModal}>
                    {options.map((option, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.photoOption}
                            onPress={option.onPress}
                        >
                            <Ionicons name={option.icon as any} size={24} color="#30B1B1" />
                            <Text style={styles.photoOptionText}>{option.text}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </TouchableOpacity>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    photoOptionsModal: {
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 20,
        width: '80%',
        maxWidth: 300,
    },
    photoOption: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    photoOptionText: {
        marginLeft: 15,
        fontSize: 16,
    },
});

export default PhotoOptionsModal;