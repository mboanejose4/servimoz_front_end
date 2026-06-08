// FAQItem.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FAQItem as FAQItemType } from './types';

interface FAQItemProps {
    faq: FAQItemType;
    index: number;
    isExpanded: boolean;
    onPress: (index: number) => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ faq, index, isExpanded, onPress }) => {
    return (
        <View style={styles.faqItem}>
            <TouchableOpacity
                style={styles.faqQuestion}
                onPress={() => onPress(index)}
            >
                <Text style={styles.faqQuestionText}>{faq.question}</Text>
                <Ionicons
                    name={isExpanded ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color="#333"
                />
            </TouchableOpacity>
            {isExpanded && (
                <View style={styles.faqAnswer}>
                    <Text style={styles.faqAnswerText}>{faq.answer}</Text>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    faqItem: {
        marginBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
        paddingBottom: 15,
    },
    faqQuestion: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
    },
    faqQuestionText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#333',
        flex: 1,
        marginRight: 10,
    },
    faqAnswer: {
        paddingVertical: 10,
    },
    faqAnswerText: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
    },
});

export default FAQItem;