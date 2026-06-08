// HistoryList.tsx
import React from 'react';
import { FlatList, View, StyleSheet } from 'react-native';
import { SearchHistoryItem } from './types';
import HistoryItem from './HistoryItem';

interface HistoryListProps {
    data: SearchHistoryItem[];
    onRepeat: (query: string) => void;
    onDelete: (id: number) => void;
    formatTime: (timestamp: string) => string;
}

const HistoryList: React.FC<HistoryListProps> = ({ data, onRepeat, onDelete, formatTime }) => {
    return (
        <FlatList
            data={data}
            renderItem={({ item }) => (
                <HistoryItem
                    item={item}
                    onRepeat={onRepeat}
                    onDelete={onDelete}
                    formatTime={formatTime}
                />
            )}
            keyExtractor={item => item.id.toString()}
            contentContainerStyle={styles.historyList}
            showsVerticalScrollIndicator={false}
        />
    );
};

const styles = StyleSheet.create({
    historyList: {
        padding: 15,
        paddingBottom: 80,
    },
});

export default HistoryList;