import React, { useState, useEffect } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
    FlatList,
} from 'react-native';
import Header from '../Home/Header';
import CategoryFilter from './CategoryFilter';
import FavoriteCard from './FavoriteCard';
import EmptyFavorites from './EmptyFavorites';
import { FavoritePlace } from '../../types';

const FavoritosScreen: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [filteredFavorites, setFilteredFavorites] = useState<FavoritePlace[]>([]);

    // Dados de exemplo para favoritos
    const favoritePlaces: FavoritePlace[] = [
        {
            id: 1,
            name: "Hospital Geral José Macamo",
            distance: "1.2 km",
            rating: 4.5,
            address: "Av. Principal, 123 - Centro",
            category: "Saúde",
            image: "https://www.jornaldomingo.co.mz/wp-content/uploads/2025/09/HOSPITAL.gif",
            latitude: -25.9687,
            longitude: 32.5793,
        },
        {
            id: 2,
            name: "Jardim Tunduru",
            distance: "0.8 km",
            rating: 4.7,
            address: "Rua das Flores, 456 - Centro",
            category: "Parques",
            image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/04/19/27/jardim-botanico-tunduro.jpg?w=700&h=400&s=1",
            latitude: -25.9647,
            longitude: 32.5873,
        },
        {
            id: 3,
            name: "Restaurante Melina",
            distance: "0.5 km",
            rating: 4.8,
            address: "Rua dos Sabores, 789 - Matola",
            category: "Alimentação",
            image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/16/3a/0f/a5/restaurante-melina-entrada.jpg?w=900&h=500&s=1",
            latitude: -25.9607,
            longitude: 32.5903,
        },
        {
            id: 4,
            name: "Mr Price",
            distance: "2.1 km",
            rating: 4.3,
            address: "Av. Marginal - Baia Mall",
            category: "Comércio",
            image: "https://lh3.googleusercontent.com/s7kZO80yv228X7JXQ7_qMimVwI7F3SsuGhENe2bOyCJmjTWFBTH8vjPyYkWHnsvzBi7JZ_v_QSTyCj95XVgm5SBz05LeUNVdpw",
            latitude: -25.9587,
            longitude: 32.5953,
        },
        {
            id: 5,
            name: "Universidade Eduardo Mondlane",
            distance: "1.5 km",
            rating: 4.2,
            address: "Av. Julius Nherere",
            category: "Educação",
            image: "https://uem.mz/wp-content/uploads/slider/cache/46f2cda76c7795086dbfd1f27fb544b5/Slide-02-scaled.jpg",
            latitude: -25.9627,
            longitude: 32.5853,
        },
        {
            id: 6,
            name: "Conselho Municipal da Cidade de Maputo",
            distance: "1.8 km",
            rating: 3.9,
            address: "Praça dos Continuadores",
            category: "Governo",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuyOW47DgdRhVP_xMHU8r286hnmMLSrt0YkA&s",
            latitude: -25.9667,
            longitude: 32.5833,
        }
    ];

    // Filtrar favoritos com base na categoria selecionada
    useEffect(() => {
        if (selectedCategory === 'all') {
            setFilteredFavorites(favoritePlaces);
        } else {
            setFilteredFavorites(
                favoritePlaces.filter(place => place.category === selectedCategory)
            );
        }
    }, [selectedCategory]);

    // Remover item dos favoritos
    const removeFavorite = (id: number) => {
        const updatedFavorites = filteredFavorites.filter(item => item.id !== id);
        setFilteredFavorites(updatedFavorites);
    };

    const handleExplorePress = () => {
        // Navegar para a tela de exploração
        console.log('Navegar para explorar locais');
    };

    return (
        <SafeAreaView style={styles.container}>
            <Header
                logoSource={require('@/assets/images/meulogo_crop.png')}
                appName="ServiMoz"
            />

            <ScrollView style={styles.scrollView}>
                {/* Título da página */}
                <Text style={styles.pageTitle}>Meus Favoritos</Text>

                {/* Filtro por categoria */}
                <CategoryFilter
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                />

                {/* Lista de favoritos */}
                {filteredFavorites.length > 0 ? (
                    <FlatList
                        data={filteredFavorites}
                        renderItem={({ item }) => (
                            <FavoriteCard place={item} onRemove={removeFavorite} />
                        )}
                        keyExtractor={item => item.id.toString()}
                        scrollEnabled={false}
                        style={styles.favoritesList}
                    />
                ) : (
                    <EmptyFavorites onExplorePress={handleExplorePress} />
                )}
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    scrollView: {
        padding: 15,
    },
    pageTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
        marginVertical: 20,
    },
    favoritesList: {
        marginBottom: 20,
    },
});

export default FavoritosScreen;