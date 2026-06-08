// components/PlaceCard.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FavoritePlace, ViewType } from './types';

interface PlaceCardProps {
    place: FavoritePlace;
    viewType: ViewType;
    onRemove: (id: number) => void;
    getIconForCategory: (category: string) => string;
    renderStars: (rating: number) => React.ReactElement[];
}

export const PlaceCard: React.FC<PlaceCardProps> = ({
    place,
    viewType,
    onRemove,
    getIconForCategory,
    renderStars,
}) => {
    const toggleFavorite = (placeId: number) => {
        Alert.alert(
            "Remover dos favoritos",
            "Tem certeza que deseja remover este local dos favoritos?",
            [
                {
                    text: "Cancelar",
                    style: "cancel"
                },
                {
                    text: "Remover",
                    onPress: () => onRemove(placeId)
                }
            ]
        );
    };

    if (viewType === 'grid') {
        return (
            <TouchableOpacity style={styles.card}>
                <View style={styles.cardImage}>
                    <Ionicons name={place.image as any} size={32} color="#777" />
                    {place.promotion && (
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>{place.promotion}</Text>
                        </View>
                    )}
                </View>

                <View style={styles.cardContent}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardTitle} numberOfLines={1}>{place.name}</Text>
                        <TouchableOpacity onPress={() => toggleFavorite(place.id)}>
                            <Ionicons name="heart" size={20} color="#ff6b6b" />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.cardCategory}>
                        <Ionicons name={getIconForCategory(place.category) as any} size={14} color="#30B1B1" />
                        <Text style={styles.categoryText}>{place.category}</Text>
                    </View>

                    <View style={styles.cardAddress}>
                        <Ionicons name="location" size={12} color="#7f8c8d" />
                        <Text style={styles.addressText} numberOfLines={1}>{place.address}</Text>
                    </View>

                    <View style={styles.statusContainer}>
                        <Ionicons
                            name={place.isOpen ? "time" : "time-outline"}
                            size={12}
                            color={place.isOpen ? "#2ecc71" : "#e74c3c"}
                        />
                        <Text style={[styles.statusText, { color: place.isOpen ? "#2ecc71" : "#e74c3c" }]}>
                            {place.isOpen ? `Aberto • ${place.openingHours}` : 'Fechado'}
                        </Text>
                    </View>

                    <View style={styles.cardFooter}>
                        <View style={styles.ratingContainer}>
                            <View style={styles.stars}>{renderStars(place.rating)}</View>
                            <Text style={styles.ratingText}>{place.rating} ({place.reviews})</Text>
                        </View>

                        <View style={styles.actions}>
                            <TouchableOpacity style={styles.actionButton}>
                                <Ionicons name="map" size={16} color="#30B1B1" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.actionButton}>
                                <Ionicons name="share-social" size={16} color="#30B1B1" />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </TouchableOpacity>
        );
    }

    return (
        <TouchableOpacity style={styles.listItem}>
            <View style={styles.listImage}>
                <Ionicons name={place.image as any} size={24} color="#777" />
            </View>

            <View style={styles.listContent}>
                <View style={styles.listHeader}>
                    <Text style={styles.listTitle} numberOfLines={1}>{place.name}</Text>
                    <TouchableOpacity onPress={() => toggleFavorite(place.id)}>
                        <Ionicons name="heart" size={20} color="#2e86de" />
                    </TouchableOpacity>
                </View>

                <View style={styles.listCategory}>
                    <Ionicons name={getIconForCategory(place.category) as any} size={14} color="#2e86de" />
                    <Text style={styles.listCategoryText}>{place.category}</Text>
                </View>

                <View style={styles.listAddress}>
                    <Ionicons name="location" size={12} color="#7f8c8d" />
                    <Text style={styles.listAddressText} numberOfLines={1}>{place.address}</Text>
                </View>

                <View style={styles.listStatusContainer}>
                    <Ionicons
                        name={place.isOpen ? "time" : "time-outline"}
                        size={12}
                        color={place.isOpen ? "#2ecc71" : "#e74c3c"}
                    />
                    <Text style={[styles.listStatusText, { color: place.isOpen ? "#2ecc71" : "#e74c3c" }]}>
                        {place.isOpen ? `Aberto • ${place.openingHours}` : 'Fechado'}
                    </Text>
                </View>

                <View style={styles.listFooter}>
                    <View style={styles.listRating}>
                        <View style={styles.stars}>{renderStars(place.rating)}</View>
                        <Text style={styles.listRatingText}>{place.rating}</Text>
                    </View>

                    <View style={styles.listActions}>
                        <TouchableOpacity style={styles.actionButton}>
                            <Ionicons name="map" size={16} color="#2e86de" />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionButton}>
                            <Ionicons name="share-social" size={16} color="#2e86de" />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        flex: 1,
        backgroundColor: 'white',
        borderRadius: 15,
        margin: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 15,
        elevation: 5,
    },
    cardImage: {
        height: 120,
        backgroundColor: '#ddd',
        justifyContent: 'center',
        alignItems: 'center',
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
    },
    badge: {
        position: 'absolute',
        top: 10,
        left: 10,
        backgroundColor: '#ff9f43',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 15,
    },
    badgeText: {
        color: 'white',
        fontSize: 12,
        fontWeight: '600',
    },
    cardContent: {
        padding: 15,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 8,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2c3e50',
        flex: 1,
        marginRight: 10,
    },
    cardCategory: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
    },
    categoryText: {
        fontSize: 12,
        color: '#30B1B1',
        marginLeft: 5,
    },
    cardAddress: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    addressText: {
        fontSize: 12,
        color: '#7f8c8d',
        marginLeft: 5,
    },
    statusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    statusText: {
        fontSize: 12,
        marginLeft: 5,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    stars: {
        flexDirection: 'row',
        marginRight: 8,
    },
    ratingText: {
        fontSize: 12,
        color: '#666',
        fontWeight: '600',
    },
    actions: {
        flexDirection: 'row',
    },
    actionButton: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#f8f9fa',
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8,
    },
    // Estilos da lista
    listItem: {
        flexDirection: 'row',
        backgroundColor: 'white',
        borderRadius: 12,
        marginVertical: 8,
        marginHorizontal: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 15,
        elevation: 5,
    },
    listImage: {
        width: 100,
        height: 100,
        backgroundColor: '#ddd',
        justifyContent: 'center',
        alignItems: 'center',
    },
    listContent: {
        flex: 1,
        padding: 12,
        justifyContent: 'space-between',
    },
    listHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 5,
    },
    listTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2c3e50',
        flex: 1,
        marginRight: 10,
    },
    listCategory: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
    },
    listCategoryText: {
        fontSize: 12,
        color: '#2e86de',
        marginLeft: 5,
    },
    listAddress: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
    },
    listAddressText: {
        fontSize: 12,
        color: '#7f8c8d',
        marginLeft: 5,
    },
    listStatusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    listStatusText: {
        fontSize: 12,
        marginLeft: 5,
    },
    listFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
    },
    listRating: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    listRatingText: {
        fontSize: 12,
        color: '#666',
        fontWeight: '600',
        marginLeft: 8,
    },
    listActions: {
        flexDirection: 'row',
    },
});