import React from 'react';
import { Modal, View, Image, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface PhotoViewModalProps {
    visible: boolean;
    photoUri: string | null;
    onClose: () => void;
}

const PhotoViewModal: React.FC<PhotoViewModalProps> = ({
    visible,
    photoUri,
    onClose
}) => {
    return (
        <Modal
            transparent={true}
            visible={visible}
            animationType="fade"
            onRequestClose={onClose}
        >
            <View style={styles.photoViewModal}>
                {photoUri ? (
                    <Image
                        source={{ uri: photoUri }}
                        style={styles.expandedProfileImage}
                        resizeMode="contain"
                    />
                ) : (
                    <View style={styles.noPhotoContainer}>
                        <Ionicons name="person" size={80} color="#ccc" />
                        <Text style={styles.noPhotoText}>Sem Foto de Perfil</Text>
                    </View>
                )}
                <TouchableOpacity
                    style={styles.closeButton}
                    onPress={onClose}
                >
                    <Ionicons name="close" size={30} color="white" />
                </TouchableOpacity>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    photoViewModal: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.9)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    expandedProfileImage: {
        width: '100%',
        height: '80%',
    },
    noPhotoContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    noPhotoText: {
        color: 'white',
        fontSize: 20,
        marginTop: 20,
    },
    closeButton: {
        position: 'absolute',
        top: 40,
        right: 20,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        borderRadius: 20,
        padding: 5,
    },
});

export default PhotoViewModal;