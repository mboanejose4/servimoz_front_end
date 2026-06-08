import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Image, FlatList, Animated, Dimensions, StyleSheet } from 'react-native';
import { Slide } from './types';

const { width } = Dimensions.get('window');

interface SlideShowProps {
    slides: Slide[];
}

const SlideShow: React.FC<SlideShowProps> = ({ slides }) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const scrollX = useRef(new Animated.Value(0)).current;
    const flatListRef = useRef<FlatList>(null);

    useEffect(() => {
        const interval = setInterval(() => {
            const nextSlide = (currentSlide + 1) % slides.length;
            setCurrentSlide(nextSlide);
            flatListRef.current?.scrollToIndex({
                index: nextSlide,
                animated: true,
            });
        }, 5000);

        return () => clearInterval(interval);
    }, [currentSlide, slides.length]);

    const handleSlideChange = (event: any) => {
        const contentOffset = event.nativeEvent.contentOffset;
        const index = Math.round(contentOffset.x / width);
        setCurrentSlide(index);
    };

    const renderSlide = ({ item }: { item: Slide }) => (
        <View style={styles.slide}>
            <Image source={{ uri: item.image }} style={styles.slideImage} />
            <View style={styles.slideOverlay} />
            <View style={styles.slideContent}>
                <Text style={styles.slideTitle}>{item.title}</Text>
                <Text style={styles.slideDescription}>{item.description}</Text>
            </View>
        </View>
    );

    return (
        <View>
            <FlatList
                ref={flatListRef}
                data={slides}
                renderItem={renderSlide}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                    { useNativeDriver: false, listener: handleSlideChange }
                )}
                scrollEventThrottle={16}
            />
            <View style={styles.pagination}>
                {slides.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.paginationDot,
                            index === currentSlide && styles.paginationDotActive,
                        ]}
                    />
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    slide: {
        width,
        height: 200,
    },
    slideImage: {
        width: '100%',
        height: '100%',
    },
    slideOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    slideContent: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        padding: 20,
        width: '100%',
    },
    slideTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 5,
    },
    slideDescription: {
        fontSize: 14,
        color: 'white',
    },
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 20,
    },
    paginationDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#ccc',
        marginHorizontal: 5,
    },
    paginationDotActive: {
        backgroundColor: '#2e86de',
        width: 12,
    },
});

export default SlideShow;