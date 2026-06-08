// ReviewCard.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Review } from './types';

interface ReviewCardProps {
    review: Review;
    onEdit: (review: Review) => void;
    onDelete: (review: Review) => void;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review, onEdit, onDelete }) => {
    const renderStars = (rating: number) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <Ionicons
                    key={i}
                    name={i <= rating ? "star" : "star-outline"}
                    size={16}
                    color="#FFD700"
                    style={styles.starIcon}
                />
            );
        }
        return <View style={styles.starsContainer}>{stars}</View>;
    };

    return (
        <View style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
                <View style={styles.placeInfo}>
                    <View style={styles.placeImage}>
                        <Ionicons name="business" size={24} color="#777" />
                    </View>
                    <View style={styles.placeDetails}>
                        <Text style={styles.placeName}>{review.place}</Text>
                        <Text style={styles.placeCategory}>{review.category}</Text>
                        <Text style={styles.reviewDate}>{review.date}</Text>
                    </View>
                </View>
                <View style={styles.reviewRating}>
                    {renderStars(review.rating)}
                    <Text style={styles.ratingValue}>{review.rating}.0</Text>
                </View>
            </View>

            <View style={styles.reviewContent}>
                <Text style={styles.reviewText}>{review.comment}</Text>

                {review.images.length > 0 && (
                    <View style={styles.reviewImages}>
                        {review.images.slice(0, 3).map((_, index) => (
                            <View key={index} style={styles.reviewImage}>
                                <Ionicons name="image" size={24} color="#777" />
                            </View>
                        ))}
                        {review.images.length > 3 && (
                            <View style={styles.reviewImage}>
                                <Text>+{review.images.length - 3}</Text>
                            </View>
                        )}
                    </View>
                )}
            </View>

            <View style={styles.reviewActions}>
                <TouchableOpacity
                    style={[styles.actionButton, styles.editButton]}
                    onPress={() => onEdit(review)}
                >
                    <Ionicons name="create-outline" size={16} color="#30B1B1" />
                    <Text style={[styles.actionButtonText, styles.editButtonText]}>Editar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.actionButton, styles.deleteButton]}
                    onPress={() => onDelete(review)}
                >
                    <Ionicons name="trash-outline" size={16} color="#e74c3c" />
                    <Text style={[styles.actionButtonText, styles.deleteButtonText]}>Eliminar</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    reviewCard: {
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 15,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    reviewHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 10,
    },
    placeInfo: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        flex: 1,
    },
    placeImage: {
        width: 60,
        height: 60,
        borderRadius: 10,
        backgroundColor: '#ddd',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    placeDetails: {
        flex: 1,
    },
    placeName: {
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 3,
    },
    placeCategory: {
        fontSize: 12,
        color: '#666',
        marginBottom: 5,
    },
    reviewDate: {
        fontSize: 12,
        color: '#999',
    },
    reviewRating: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    starsContainer: {
        flexDirection: 'row',
        marginRight: 5,
    },
    starIcon: {
        marginRight: 2,
    },
    ratingValue: {
        fontWeight: 'bold',
        color: '#333',
    },
    reviewContent: {
        marginTop: 10,
    },
    reviewText: {
        fontSize: 14,
        lineHeight: 20,
        color: '#444',
        marginBottom: 10,
    },
    reviewImages: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 10,
    },
    reviewImage: {
        width: 80,
        height: 80,
        borderRadius: 8,
        backgroundColor: '#eee',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 5,
        marginBottom: 5,
    },
    reviewActions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: 10,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f8f9fa',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 15,
        marginLeft: 8,
    },
    actionButtonText: {
        fontSize: 12,
        marginLeft: 4,
    },
    editButton: {},
    editButtonText: {
        color: '#30B1B1',
    },
    deleteButton: {},
    deleteButtonText: {
        color: '#e74c3c',
    },
});

export default ReviewCard;