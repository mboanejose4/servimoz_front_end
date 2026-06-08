import React, { useEffect, useRef, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Category } from '../../types/index';
import CategoryItem from './CategoryItem';

interface CategoriesCarouselProps {
    categories: Category[];
    sectionTitle: string;
}

const CategoriesCarousel: React.FC<CategoriesCarouselProps> = ({
    categories,
    sectionTitle
}) => {
    const flatListRef = useRef<FlatList>(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isUserInteracting, setIsUserInteracting] = useState(false);

    useEffect(() => {
        if (isUserInteracting) return;

        const interval = setInterval(() => {
            const nextIndex = (currentIndex + 1) % categories.length;
            setCurrentIndex(nextIndex);

            flatListRef.current?.scrollToIndex({
                index: nextIndex,
                animated: true,
                viewPosition: 0.5
            });
        }, 5000);

        return () => clearInterval(interval);
    }, [currentIndex, isUserInteracting, categories.length]);

    const handleScroll = (event: any) => {
        const contentOffsetX = event.nativeEvent.contentOffset.x;
        const viewSize = event.nativeEvent.layoutMeasurement.width;
        const newIndex = Math.floor(contentOffsetX / viewSize);

        if (newIndex !== currentIndex) {
            setCurrentIndex(newIndex);
            setIsUserInteracting(true);
            setTimeout(() => setIsUserInteracting(false), 10000);
        }
    };

    const renderCategoryItem = ({ item }: { item: Category }) => (
        <CategoryItem item={item} />
    );

    return (
        <>
            <Text style={styles.sectionTitle}>{sectionTitle}</Text>

            <FlatList
                ref={flatListRef}
                data={categories}
                renderItem={renderCategoryItem}
                keyExtractor={(item) => item.id.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                pagingEnabled
                onScroll={handleScroll}
                onScrollBeginDrag={() => setIsUserInteracting(true)}
                onScrollEndDrag={() => setIsUserInteracting(false)}
                onMomentumScrollEnd={() => setIsUserInteracting(false)}
                getItemLayout={(data, index) => ({
                    length: 95,
                    offset: 95 * index,
                    index,
                })}
                style={styles.categoriesContainer}
            />

            <View style={styles.pagination}>
                {categories.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.paginationDot,
                            index === currentIndex && styles.paginationDotActive
                        ]}
                    />
                ))}
            </View>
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
    categoriesContainer: {
        marginBottom: 15,
        height: 100,
    },
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
    },
    paginationDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#ccc',
        marginHorizontal: 4,
    },
    paginationDotActive: {
        backgroundColor: '#30B1B1',
        width: 12,
    },
});

export default CategoriesCarousel;