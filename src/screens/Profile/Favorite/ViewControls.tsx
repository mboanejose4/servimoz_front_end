// components/ViewControls.tsx
import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ViewType } from './types';

interface ViewControlsProps {
    viewType: ViewType;
    onViewTypeChange: (type: ViewType) => void;
}

export const ViewControls: React.FC<ViewControlsProps> = ({
    viewType,
    onViewTypeChange,
}) => (
    <View style={styles.viewControls}>
        <TouchableOpacity
            style={[styles.viewButton, viewType === 'grid' && styles.activeViewButton]}
            onPress={() => onViewTypeChange('grid')}
        >
            <Ionicons name="grid" size={16} color={viewType === 'grid' ? 'white' : '#30B1B1'} />
        </TouchableOpacity>
        <TouchableOpacity
            style={[styles.viewButton, viewType === 'list' && styles.activeViewButton]}
            onPress={() => onViewTypeChange('list')}
        >
            <Ionicons name="list" size={16} color={viewType === 'list' ? 'white' : '#30B1B1'} />
        </TouchableOpacity>
    </View>
);

const styles = StyleSheet.create({
    viewControls: {
        flexDirection: 'row',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 5,
    },
    viewButton: {
        padding: 8,
        backgroundColor: 'white',
    },
    activeViewButton: {
        backgroundColor: '#30B1B1',
    },
});