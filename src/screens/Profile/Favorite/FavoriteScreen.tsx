// screens/FavoritesScreen.tsx
import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    SafeAreaView,
    TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { ViewControls } from './ViewControls';
import { SearchAndFilter } from './SearchAndFilter';
import { PlaceCard } from './PlaceCard';
import { EmptyState } from './EmptyState';
import CategoryItem from '../../Home/CategoryItem';
import { getIconForCategory } from '../../utils/iconUtils';
import { FavoritePlace, ViewType } from './types';
import { Category } from '../../../types/index';

const FavoritesScreen: React.FC = () => {
    const navigation = useNavigation();
    const [viewType, setViewType] = useState<ViewType>('grid');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Todos');
    const [favoritePlaces, setFavoritePlaces] = useState<FavoritePlace[]>([
        {
            id: 1,
            name: "Restaurante Sabores de Moçambique",
            category: "Restaurante",
            address: "Av. 25 de Setembro, 123, Maputo",
            rating: 4.7,
            reviews: 128,
            distance: "1.2km",
            promotion: "10% desconto",
            image: "restaurant",
            isOpen: true,
            openingHours: "08:00 - 22:00"
        },
    ]);

    // Definir categorias com ícones
    const categories: Category[] = [
        { id: 1, name: 'Todos', icon: 'all-inclusive' },
        { id: 2, name: 'Restaurantes', icon: 'restaurant' },
        { id: 3, name: 'Hotéis', icon: 'hotel' },
        { id: 4, name: 'Praias', icon: 'beach-access' },
        { id: 5, name: 'Compras', icon: 'shopping-cart' },
        { id: 6, name: 'Culturais', icon: 'museum' },
        { id: 7, name: 'Serviços', icon: 'miscellaneous-services' },
    ];

    const renderStars = (rating: number) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;

        for (let i = 1; i <= 5; i++) {
            if (i <= fullStars) {
                stars.push(<Ionicons key={i} name="star" size={14} color="#FFD700" />);
            } else if (i === fullStars + 1 && hasHalfStar) {
                stars.push(<Ionicons key={i} name="star-half" size={14} color="#FFD700" />);
            } else {
                stars.push(<Ionicons key={i} name="star-outline" size={14} color="#FFD700" />);
            }
        }

        return stars;
    };

    const removeFavorite = (placeId: number) => {
        const updatedPlaces = favoritePlaces.filter(place => place.id !== placeId);
        setFavoritePlaces(updatedPlaces);
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Adicionando botão de voltar separado */}
            <TouchableOpacity
                style={styles.backButton}
                onPress={() => navigation.goBack()}
            >
                <Ionicons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>

            <View style={styles.pageHeader}>
                <View>
                    <Text style={styles.pageTitle}>Meus Favoritos</Text>
                    <View style={styles.countBadge}>
                        <Text style={styles.countText}>{favoritePlaces.length} locais</Text>
                    </View>
                </View>

                <ViewControls viewType={viewType} onViewTypeChange={setViewType} />
            </View>

            <SearchAndFilter searchTerm={searchTerm} onSearchChange={setSearchTerm} />

            {/* Substituir a lista de categorias pelo componente CategoryItem */}
            <View style={styles.categoriesContainer}>
                <FlatList
                    horizontal
                    data={categories}
                    renderItem={({ item }) => (
                        <CategoryItem
                            item={item}
                            onPress={() => setSelectedCategory(item.name)}
                            isSelected={selectedCategory === item.name}
                        />
                    )}
                    keyExtractor={(item) => item.id.toString()}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoriesList}
                />
            </View>

            {favoritePlaces.length === 0 ? (
                <EmptyState onExplore={() => navigation.navigate('Home')} />
            ) : (
                <FlatList
                    data={favoritePlaces}
                    key={viewType === 'grid' ? 1 : 2}
                    keyExtractor={item => item.id.toString()}
                    numColumns={viewType === 'grid' ? 2 : 1}
                    renderItem={({ item }) => (
                        <PlaceCard
                            place={item}
                            viewType={viewType}
                            onRemove={removeFavorite}
                            getIconForCategory={getIconForCategory}
                            renderStars={renderStars}
                        />
                    )}
                    contentContainerStyle={styles.listContainer}
                    showsVerticalScrollIndicator={false}
                />
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f7fa',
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
    pageHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 15,
        marginBottom: 15,
        marginTop: 95,
    },
    pageTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2c3e50',
    },
    countBadge: {
        backgroundColor: '#30B1B1',
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 20,
        alignSelf: 'flex-start',
        marginTop: 5,
    },
    countText: {
        color: 'white',
        fontSize: 12,
        fontWeight: '600',
    },
    categoriesContainer: {
        marginBottom: 15,
    },
    categoriesList: {
        paddingHorizontal: 15,
    },
    listContainer: {
        paddingHorizontal: 10,
        paddingBottom: 80,
    },
});

export default FavoritesScreen;