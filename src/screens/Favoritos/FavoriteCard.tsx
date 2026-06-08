import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FavoritePlace } from '../../types';

interface FavoriteCardProps {
    place: FavoritePlace;
    onRemove: (id: number) => void;
}

const FavoriteCard: React.FC<FavoriteCardProps> = ({ place, onRemove }) => {
    return (
        <View style={styles.favoriteCard}>
            <Image source={{ uri: place.image }} style={styles.favoriteImage} />
            <TouchableOpacity
                style={styles.favoriteOverlay}
                onPress={() => onRemove(place.id)}
            >
                <Ionicons name="heart" size={24} color="#ff6b6b" />
            </TouchableOpacity>
            <View style={styles.favoriteDetails}>
                <Text style={styles.favoriteName}>{place.name}</Text>
                <View style={styles.favoriteInfo}>
                    <Text style={styles.favoriteDistance}>{place.distance}</Text>
                    <View style={styles.favoriteRating}>
                        <Ionicons name="star" size={16} color="#ff9f43" />
                        <Text style={styles.ratingText}>{place.rating}</Text>
                    </View>
                </View>
                <Text style={styles.favoriteAddress}>{place.address}</Text>
                <View style={styles.favoriteCategory}>
                    <Text style={styles.categoryText}>{place.category}</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    favoriteCard: {
        backgroundColor: 'white',
        borderRadius: 15,
        overflow: 'hidden',
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    favoriteImage: {
        width: '100%',
        height: 150,
    },
    favoriteOverlay: {
        position: 'absolute',
        top: 10,
        right: 10,
        backgroundColor: 'white',
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    favoriteDetails: {
        padding: 15,
    },
    favoriteName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
    },
    favoriteInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 5,
    },
    favoriteDistance: {
        color: '#666',
        fontSize: 14,
    },
    favoriteRating: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    ratingText: {
        color: '#666',
        fontSize: 14,
        marginLeft: 5,
    },
    favoriteAddress: {
        color: '#666',
        fontSize: 14,
        marginBottom: 10,
    },
    favoriteCategory: {
        alignSelf: 'flex-start',
        backgroundColor: '#eaf0ff',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 15,
    },
    categoryText: {
        color: '#30B1B1',
        fontSize: 12,
        fontWeight: '500',
    },
});

export default FavoriteCard;