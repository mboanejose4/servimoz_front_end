import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, View } from 'react-native';
import { Category, Place } from '../../types/index';
import CategoriesCarousel from './CategoriesCarousel';
import Header from './Header';
import NearbyPlaces from './NearbyPlaces';
import SearchBar from './SearchBar';

const HomeScreen: React.FC = () => {
    const router = useRouter();

    const categories: Category[] = [
        { id: 1, name: 'Saúde', icon: 'medical-services' },
        { id: 2, name: 'Alimentação', icon: 'restaurant' },
        { id: 3, name: 'Comércio', icon: 'shopping-cart' },
        { id: 4, name: 'Parques', icon: 'park' },
        { id: 5, name: 'Educação', icon: 'school' },
        { id: 6, name: 'Governo', icon: 'account-balance' },
    ];

    const nearbyPlaces: Place[] = [
        {
            id: 1,
            name: 'Hospital Central',
            distance: '1.2 km',
            rating: 4.5,
            address: 'Av. Principal, 123 - Centro',
            image: 'https://aimnews.org/wp-content/uploads/2023/06/HCM-1.jpg',
            latitude: -25.9687,
            longitude: 32.5793,
        },
        {
            id: 2,
            name: 'Praça dos Heróis',
            distance: '0.8 km',
            rating: 4.7,
            address: 'Rua das Flores, 456 - Centro',
            image: 'https://upload.wikimedia.org/wikipedia/commons/0/09/Pra%C3%A7a_dos_Her%C3%B3is_Mo%C3%A7ambicanos_Maputo_1.JPG',
            latitude: -25.9647,
            longitude: 32.5873,
        },
        {
            id: 3,
            name: 'Centro Estudantil',
            distance: '1.5 km',
            rating: 4.3,
            address: 'Rua da Educação, 789 - Vila Nova',
            image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj0KhEXg3OOSTXZugp_ttJlui2r-PEm2_VLYQbMU97QITLWKnNCOhwwUI47IQCAp50_WikVWLu8i_Vj9f-K097RcjMaZkI9Hz1n7QGXHtHnB454R2VlnCcLs4sryw0MvGKW1eW_E7Nvhpty/s1600/1+Cantinho+do+C%C3%A9u.JPG',
            latitude: -25.9607,
            longitude: 32.5903,
        },
        {
            id: 4,
            name: 'Mercado Central',
            distance: '1.1 km',
            rating: 4.1,
            address: 'Bairro Central, Av. 25 de Setembro',
            image: 'https://imgmd.net/images/c_limit%2Cw_800/v1/guia/1602982/mercado-central-de-maputo.jpg',
            latitude: -15.3397,
            longitude: 22.5560,
        },
    ];

    const handleSearch = (text: string) => {
        // Implementar busca
        console.log('Search text:', text);
    };

    /*const handlePlacePress = (place: Place) => {
        router.push({
            pathname: "/places/[id]",
            params: { id: place.id }
        });
    };*/

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.dashboard}>
                <Header
                    logoSource={require('@/assets/images/meulogo_crop.png')}
                    appName="ServiMoz"
                />

                <SearchBar
                    placeholder="Buscar serviços ou locais..."
                    onChangeText={handleSearch}
                />

                <ScrollView showsVerticalScrollIndicator={false}>
                    <CategoriesCarousel
                        categories={categories}
                        sectionTitle="Categorias"
                    />

                    <NearbyPlaces
                        places={nearbyPlaces}
                        sectionTitle="Locais Próximos"
                      //  onPlacePress={handlePlacePress}
                    />
                </ScrollView>

            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    dashboard: {
        flex: 1,
        padding: 15,
    },
    mapContainer: {
        height: 300, // Altura fixa para o container do mapa
        marginVertical: 15,
        borderRadius: 10,
        overflow: 'hidden',
    }
});

export default HomeScreen;