import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
    Image,
    Linking,
    TouchableOpacity,
    Alert,
    Platform,
    SafeAreaView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Place } from '../../types';

const PlaceDetailsScreen: React.FC = () => {
    const router = useRouter();
    const params = useLocalSearchParams();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Em uma implementação real, esses dados viriam de uma API
    const place: Place = {
        id: 1,
        name: 'Hospital Central',
        distance: '1.2 km',
        rating: 4.5,
        address: 'Av. Principal, 123 - Centro',
        image: 'https://aimnews.org/wp-content/uploads/2023/06/HCM-1.jpg',
        latitude: -25.9687,
        longitude: 32.5793,
    };

    const additionalImages = [
        'https://aimnews.org/wp-content/uploads/2023/06/HCM-1.jpg',
        'https://example.com/image2.jpg',
        'https://example.com/image3.jpg',
    ];

    const services = [
        { id: 1, name: 'Consulta médica geral', price: '500 MZN', duration: '30 min' },
        { id: 2, name: 'Exame blood test', price: '250 MZN', duration: '15 min' },
        { id: 3, name: 'Curativo', price: '150 MZN', duration: '20 min' },
    ];

    const workingHours = [
        { day: 'Segunda a Sexta', hours: '7:00 - 19:00' },
        { day: 'Sábado', hours: '8:00 - 14:00' },
        { day: 'Domingo', hours: 'Fechado' },
    ];

    const handleCall = () => {
        Linking.openURL('tel:+258841234567');
    };

    const handleNavigate = () => {
        const url = Platform.select({
            ios: `maps:0,0?q=${place.latitude},${place.longitude}`,
            android: `geo:0,0?q=${place.latitude},${place.longitude}`,
        });

        if (url) {
            Linking.openURL(url);
        }
    };

    const handleRequestService = (serviceId: number, serviceName: string) => {
        router.push({
            pathname: '/booking',
            params: {
                placeId: place.id,
                placeName: place.name,
                serviceId: serviceId,
                serviceName: serviceName
            }
        });
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header com botão de voltar */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => router.back()}
                >
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Detalhes do Local</Text>
                <View style={styles.headerRight} />
            </View>

            <ScrollView style={styles.scrollView}>
                {/* Imagem principal */}
                <Image source={{ uri: place.image }} style={styles.mainImage} />

                {/* Informações básicas */}
                <View style={styles.section}>
                    <Text style={styles.placeName}>{place.name}</Text>
                    <View style={styles.ratingContainer}>
                        <Ionicons name="star" size={20} color="#ff9f43" />
                        <Text style={styles.ratingText}>{place.rating} (142 avaliações)</Text>
                    </View>
                    <View style={styles.distanceContainer}>
                        <Ionicons name="location" size={16} color="#666" />
                        <Text style={styles.distanceText}>{place.distance} - {place.address}</Text>
                    </View>
                </View>

                {/* Horário de funcionamento */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Horário de Funcionamento</Text>
                    {workingHours.map((item, index) => (
                        <View key={index} style={styles.hoursRow}>
                            <Text style={styles.hoursDay}>{item.day}</Text>
                            <Text style={styles.hoursTime}>{item.hours}</Text>
                        </View>
                    ))}
                    <Text style={styles.openStatus}>Aberto agora • Fecha às 19:00</Text>
                </View>

                {/* Serviços oferecidos */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Serviços Disponíveis</Text>
                    {services.map((service) => (
                        <TouchableOpacity
                            key={service.id}
                            style={styles.serviceItem}
                            onPress={() => handleRequestService(service.id, service.name)}
                        >
                            <View style={styles.serviceInfo}>
                                <Text style={styles.serviceName}>{service.name}</Text>
                                <Text style={styles.serviceDetails}>{service.duration} • {service.price}</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color="#ccc" />
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Informações de contato */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Contato</Text>
                    <TouchableOpacity style={styles.contactItem} onPress={handleCall}>
                        <Ionicons name="call" size={20} color="#30B1B1" />
                        <Text style={styles.contactText}>+258 84 123 4567</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.contactItem} onPress={() => Linking.openURL('mailto:contato@hospital.com')}>
                        <Ionicons name="mail" size={20} color="#30B1B1" />
                        <Text style={styles.contactText}>contato@hospital.com</Text>
                    </TouchableOpacity>
                </View>

                {/* Ações */}
                <View style={styles.actionsContainer}>
                    <View style={styles.navigateButton}>
                        <TouchableOpacity
                            style={styles.navigateButtonContent}
                            onPress={handleNavigate}
                        >
                            <Ionicons name="navigate" size={20} color="#30B1B1" />
                            <Text style={styles.navigateButtonText}>Como Chegar?</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.callButton}>
                        <TouchableOpacity
                            style={styles.callButtonContent}
                            onPress={handleCall}
                        >
                            <Ionicons name="call" size={20} color="#4CAF50" />
                            <Text style={styles.callButtonText}>Ligar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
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
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 15,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    backButton: {
        padding: 5,
        backgroundColor: '#30B1B1',
        borderRadius: 50
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        paddingTop: 15,
        paddingBottom: 10
    },
    headerRight: {
        width: 30, // Para equilibrar o layout
    },
    mainImage: {
        width: '100%',
        height: 250,
    },
    section: {
        backgroundColor: 'white',
        padding: 15,
        marginBottom: 10,
    },
    placeName: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
    },
    ratingText: {
        marginLeft: 5,
        fontSize: 16,
        color: '#666',
    },
    distanceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    distanceText: {
        marginLeft: 5,
        fontSize: 14,
        color: '#666',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    hoursRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    hoursDay: {
        fontSize: 14,
    },
    hoursTime: {
        fontSize: 14,
        color: '#666',
    },
    openStatus: {
        marginTop: 5,
        color: 'green',
        fontWeight: 'bold',
    },
    serviceItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    serviceInfo: {
        flex: 1,
    },
    serviceName: {
        fontSize: 16,
        marginBottom: 4,
    },
    serviceDetails: {
        fontSize: 14,
        color: '#666',
    },
    contactItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    contactText: {
        marginLeft: 10,
        fontSize: 16,
    },
    actionsContainer: {
        flexDirection: 'row',
        padding: 15,
        backgroundColor: 'white',
        marginBottom: 60,
    },
    navigateButton: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    navigateButtonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
    },
    callButton: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    callButtonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
    },
    navigateButtonText: {
        color: '#30B1B1',
        fontWeight: 'bold',
        marginLeft: 5,
    },
    callButtonText: {
        color: '#4CAF50',
        fontWeight: 'bold',
        marginLeft: 5,
    },
});

export default PlaceDetailsScreen;