import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Place } from '../../types/index';

interface PlaceCardProps {
    place: Place;
}

const PlaceCard: React.FC<PlaceCardProps> = ({ place }) => {
    const router = useRouter();

    const handlePress = () => {
        console.log("Navegando para o lugar:", place.id);
        router.push({
            pathname: "/places/[id]",
            params: { id: place.id.toString() }
        });
    };

    return (
        <TouchableOpacity
            style={styles.placeCard}
            onPress={handlePress}
            activeOpacity={0.8}
        >
            <ImageBackground
                source={{ uri: place.image }}
                style={styles.placeImage}
                imageStyle={styles.placeImageStyle}
            >
                <View style={styles.imageOverlay}>
                    <View style={styles.placeRating}>
                        <Ionicons name="star" size={16} color="#ff9f43" />
                        <Text style={styles.ratingText}>{place.rating}</Text>
                    </View>
                    <TouchableOpacity
                        style={styles.detailsButton}
                        onPress={handlePress}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                        <Text style={styles.detailsButtonText}>Detalhes</Text>
                    </TouchableOpacity>
                </View>
            </ImageBackground>
            <View style={styles.placeDetails}>
                <Text style={styles.placeName}>{place.name}</Text>
                <View style={styles.placeInfo}>
                    <Text style={styles.placeDistance}>{place.distance}</Text>
                    <Text style={styles.placeAddress}>{place.address}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    placeCard: {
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
    placeImage: {
        width: '100%',
        height: 150,
    },
    placeImageStyle: {
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
    },
    imageOverlay: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        padding: 10,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
    },
    placeRating: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        borderRadius: 12,
        paddingHorizontal: 8,
        paddingVertical: 4,
    },
    ratingText: {
        color: 'white',
        fontSize: 14,
        marginLeft: 5,
        fontWeight: 'bold',
    },
    detailsButton: {
        backgroundColor: '#30B1B1',
        borderRadius: 20,
        paddingHorizontal: 12,
        paddingVertical: 6,
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.3,
                shadowRadius: 2,
            },
            android: {
                elevation: 3,
            },
        }),
    },
    detailsButtonText: {
        color: 'white',
        fontSize: 14,
        fontWeight: 'bold',
    },
    placeDetails: {
        padding: 15,
    },
    placeName: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    placeInfo: {
        marginBottom: 5,
    },
    placeDistance: {
        color: '#666',
        fontSize: 14,
        marginBottom: 3,
    },
    placeAddress: {
        color: '#666',
        fontSize: 14,
    },
});

export default PlaceCard;