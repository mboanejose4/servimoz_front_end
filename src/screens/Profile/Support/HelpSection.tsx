import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface HelpSectionProps {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    children: React.ReactNode;
}

const HelpSection: React.FC<HelpSectionProps> = ({ icon, title, children }) => {
    return (
        <View style={styles.helpSection}>
            <View style={styles.sectionTitle}>
                <View style={styles.sectionIcon}>
                    <Ionicons name={icon} size={24} color="#30B1B1" />
                </View>
                <Text style={styles.sectionTitleText}>{title}</Text>
            </View>
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    helpSection: {
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 20,
        marginBottom: 20,
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 3,
            },
            android: {
                elevation: 3,
            },
        }),
    },
    sectionTitle: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    sectionIcon: {
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: '#eaf0ff',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    sectionTitleText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },
});

export default HelpSection;