import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ProfilePhotoProps {
    photoUri: string | null;
    onChangePhoto: () => void;
}

const ProfilePhoto: React.FC<ProfilePhotoProps> = ({ photoUri, onChangePhoto }) => {
    return (
        <View style={styles.profilePictureContainer}>
            <View style={styles.profilePicture}>
                {photoUri ? (
                    <Image
                        source={{ uri: photoUri }}
                        style={styles.profileImage}
                    />
                ) : (
                    <Ionicons name="person" size={40} color="#777" />
                )}
            </View>
            <TouchableOpacity style={styles.changePhoto} onPress={onChangePhoto}>
                <Ionicons name="pencil" size={22} color="white" />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    profilePictureContainer: {
        position: 'relative',
        marginBottom: 15,
    },
    profilePicture: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#ddd',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    profileImage: {
        width: '100%',
        height: '100%',
        borderRadius: 50,
    },
    changePhoto: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#30B1B1',
        width: 40,
        height: 40,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default ProfilePhoto;