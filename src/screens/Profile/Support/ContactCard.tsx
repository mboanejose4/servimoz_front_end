// ContactCard.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ContactOption } from './types';

interface ContactCardProps {
    option: ContactOption;
}

const ContactCard: React.FC<ContactCardProps> = ({ option }) => {
    return (
        <View style={styles.contactCard}>
            <Ionicons name={option.icon as keyof typeof Ionicons.glyphMap} size={32} color="#30B1B1" style={styles.contactIcon} />
            <Text style={styles.contactTitle}>{option.title}</Text>
            <Text style={styles.contactDescription}>{option.description}</Text>
            <TouchableOpacity style={styles.contactButton} onPress={option.onPress}>
                <Text style={styles.contactButtonText}>{option.actionText}</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    contactCard: {
        backgroundColor: '#f9f9f9',
        borderRadius: 10,
        padding: 20,
        alignItems: 'center',
        width: '100%',
        marginBottom: 15,
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 3,
            },
            android: {
                elevation: 2,
            },
        }),
    },
    contactIcon: {
        marginBottom: 15,
    },
    contactTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 10,
        textAlign: 'center',
    },
    contactDescription: {
        fontSize: 14,
        color: '#666',
        marginBottom: 15,
        textAlign: 'center',
    },
    contactButton: {
        backgroundColor: '#30B1B1',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
    },
    contactButtonText: {
        color: 'white',
        fontSize: 14,
    },
});

export default ContactCard;