// ResourceLink.tsx
import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ResourceLink as ResourceLinkType } from './types';

interface ResourceLinkProps {
    resource: ResourceLinkType;
}

const ResourceLink: React.FC<ResourceLinkProps> = ({ resource }) => {
    return (
        <TouchableOpacity style={styles.resourceLink} onPress={resource.onPress}>
            <Ionicons name={resource.icon as keyof typeof Ionicons.glyphMap} size={20} color="#30B1B1" style={styles.resourceIcon} />
            <Text style={styles.resourceLinkText}>{resource.text}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    resourceLink: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f9f9f9',
        padding: 15,
        borderRadius: 10,
        width: '48%',
        marginBottom: 10,
    },
    resourceIcon: {
        marginRight: 15,
    },
    resourceLinkText: {
        fontSize: 14,
        color: '#333',
    },
});

export default ResourceLink;