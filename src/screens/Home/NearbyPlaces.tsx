import React from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { Place } from '../../types/index';
import PlaceCard from './PlaceCard';

interface NearbyPlacesProps {
    places: Place[];
    sectionTitle: string;
    onPlacePress?: (place: Place) => void;
}

const NearbyPlaces: React.FC<NearbyPlacesProps> = ({
    places,
    sectionTitle,
    onPlacePress
}) => {
    const renderPlaceItem = ({ item }: { item: Place }) => (
        <PlaceCard
            place={item}
            onPressDetails={() => onPlacePress && onPlacePress(item)}
        />
    );

    return (
        <>
            <Text style={styles.sectionTitle}>{sectionTitle}</Text>
            <FlatList
                data={places}
                renderItem={renderPlaceItem}
                keyExtractor={(item) => item.id.toString()}
                scrollEnabled={false}
            />
        </>
    );
};

const styles = StyleSheet.create({
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginVertical: 15,
    },
});

export default NearbyPlaces;