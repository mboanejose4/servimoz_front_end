// MyReviewsScreen.tsx
import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import FilterModal from './FilterModal';
import ReviewCard from './ReviewCard';
import EmptyState from './EmptyState';
import { Review, FilterOption } from './types';

const MyReviewsScreen: React.FC = () => {
    const navigation = useNavigation();
    const [reviews, setReviews] = useState<Review[]>([
        {
            id: 1,
            place: "Restaurante Sabores de Moçambique",
            category: "Restaurante • Comida tradicional",
            rating: 5,
            comment: "Experiência incrível! A matapa estava deliciosa e o atendimento foi excepcional. Recomendo fortemente!",
            date: "15 Mar 2023",
            images: [1, 2, 3]
        },
        {
            id: 2,
            place: "Hotel Costa do Sol",
            category: "Hotel • Hospedagem",
            rating: 4,
            comment: "Ótima localização e quartos confortáveis. Só senti falta de mais variedade no pequeno-almoço.",
            date: "28 Fev 2023",
            images: [1]
        },
        {
            id: 3,
            place: "Auto Eléctrico Nacional",
            category: "Oficina • Reparação de veículos",
            rating: 3,
            comment: "Resolvem o problema, mas demoram mais do que o prometido. Preços razoáveis.",
            date: "10 Jan 2023",
            images: []
        },
        {
            id: 4,
            place: "Praia do Tofo",
            category: "Praia • Atração turística",
            rating: 5,
            comment: "Lugar paradisíaco! Águas cristalinas e areia branca. Perfeito para mergulho e relaxamento.",
            date: "05 Dez 2022",
            images: [1, 2, 3, 4, 5, 6]
        },
        {
            id: 5,
            place: "Mercado do Peixe",
            category: "Mercado • Alimentação",
            rating: 2,
            comment: "Peixe fresco mas muito caro para turistas. Não gostei da forma como tentaram cobrar valores diferentes.",
            date: "22 Nov 2022",
            images: []
        }
    ]);

    const [filterModalVisible, setFilterModalVisible] = useState(false);
    const [selectedFilter, setSelectedFilter] = useState<FilterOption>('all');
    const [filteredReviews, setFilteredReviews] = useState<Review[]>(reviews);

    // Aplicar filtro
    const applyFilter = (filter: FilterOption) => {
        let result = reviews;

        if (filter === 'withPhotos') {
            result = reviews.filter(review => review.images.length > 0);
        } else if (filter !== 'all') {
            const ratingValue = parseInt(filter);
            result = reviews.filter(review => review.rating === ratingValue);
        }

        setFilteredReviews(result);
        setSelectedFilter(filter);
        setFilterModalVisible(false);
    };

    // Manipuladores de eventos
    const handleEditReview = (review: Review) => {
        Alert.alert('Editar', `Editar avaliação: ${review.place}`);
    };

    const handleDeleteReview = (review: Review) => {
        Alert.alert(
            'Eliminar Avaliação',
            `Tem certeza que deseja eliminar sua avaliação de ${review.place}?`,
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Eliminar',
                    style: 'destructive',
                    onPress: () => {
                        setReviews(reviews.filter(r => r.id !== review.id));
                        Alert.alert('Sucesso', `Avaliação de ${review.place} eliminada!`);
                    }
                }
            ]
        );
    };

    const handleBackPress = () => {
        // Navegar para trás
    };

    const handleSettingsPress = () => {
        // Abrir configurações
    };

    const handleExplorePress = () => {
        // Navegar para explorar locais
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.backButton}
                onPress={() => navigation.goBack()}
            >
                <Ionicons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>

            {/* Page Title */}
            <View style={styles.pageTitle}>
                <Text style={styles.pageTitleText}>Minhas Avaliações</Text>
                <TouchableOpacity
                    style={styles.filterButton}
                    onPress={() => setFilterModalVisible(true)}
                >
                    <Ionicons name="filter" size={16} color="#fff" />
                    <Text style={styles.filterButtonText}>Filtrar</Text>
                </TouchableOpacity>
            </View>

            {/* Reviews List */}
            {filteredReviews.length === 0 ? (
                <EmptyState onExplore={handleExplorePress} />
            ) : (
                <FlatList
                    data={filteredReviews}
                    renderItem={({ item }) => (
                        <ReviewCard
                            review={item}
                            onEdit={handleEditReview}
                            onDelete={handleDeleteReview}
                        />
                    )}
                    keyExtractor={item => item.id.toString()}
                    contentContainerStyle={styles.reviewsList}
                    showsVerticalScrollIndicator={false}
                />
            )}

            {/* Filter Modal */}
            <FilterModal
                visible={filterModalVisible}
                selectedFilter={selectedFilter}
                onClose={() => setFilterModalVisible(false)}
                onFilterSelect={setSelectedFilter}
                onApply={() => applyFilter(selectedFilter)}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    backButton: {
        position: 'absolute',
        top: 35,
        left: 15,
        zIndex: 10,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#30B1B1',
        justifyContent: 'center',
        alignItems: 'center',
    },
    pageTitle: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 15,
        marginTop: 95,
        marginBottom: 15,
    },
    pageTitleText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    filterButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#30B1B1',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
    },
    filterButtonText: {
        color: '#fff',
        fontSize: 14,
        marginLeft: 5,
    },
    reviewsList: {
        padding: 15,
        paddingBottom: 80,
    },
});

export default MyReviewsScreen;