import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Service } from './types';

interface ServiceListProps {
    services: Service[];
    onServicePress: () => void;
}

const ServiceList: React.FC<ServiceListProps> = ({ services, onServicePress }) => {
    const renderService = ({ item }: { item: Service }) => (
        <TouchableOpacity style={styles.serviceCard} onPress={onServicePress}>
            <Image source={{ uri: item.image }} style={styles.serviceImage} />
            <View style={styles.serviceDetails}>
                <Text style={styles.serviceName}>{item.name}</Text>
                <View style={styles.serviceInfo}>
                    <Text style={styles.serviceDistance}>{item.distance}</Text>
                    <View style={styles.serviceRating}>
                        <Ionicons name="star" size={16} color="#ff9f43" />
                        <Text style={styles.ratingText}>{item.rating}</Text>
                    </View>
                </View>
                <Text style={styles.serviceAddress}>{item.address}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <FlatList
            data={services}
            renderItem={renderService}
            scrollEnabled={false}
        />
    );
};

const styles = StyleSheet.create({
    serviceCard: {
        backgroundColor: 'white',
        borderRadius: 15,
        overflow: 'hidden',
        marginBottom: 15,
        elevation: 2,
    },
    serviceImage: {
        width: '100%',
        height: 150,
    },
    serviceDetails: {
        padding: 15,
    },
    serviceName: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    serviceInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 5,
    },
    serviceDistance: {
        color: '#666',
    },
    serviceRating: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    ratingText: {
        marginLeft: 5,
        color: '#666',
    },
    serviceAddress: {
        color: '#666',
        fontSize: 12,
    },
});

export default ServiceList;