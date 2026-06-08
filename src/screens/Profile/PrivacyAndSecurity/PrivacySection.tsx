import React, { ReactNode } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface PrivacySectionProps {
    title: string;
    icon: string;
    children: ReactNode;
}

const PrivacySection = ({ title, icon, children }: PrivacySectionProps) => {
    return (
        <View style={styles.privacySection}>
            <Text style={styles.sectionTitle}>
                <Ionicons name={icon as any} size={16} color="#30B1B1" /> {title}
            </Text>
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    privacySection: {
        marginBottom: 25,
    },
    sectionTitle: {
        fontSize: 18,
        color: '#333',
        marginBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
    },
});

export default PrivacySection;