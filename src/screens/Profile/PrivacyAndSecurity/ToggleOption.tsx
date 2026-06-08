import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

interface ToggleOptionProps {
    title: string;
    description: string;
    value: boolean;
    onValueChange: (value: boolean) => void;
}

const ToggleOption = ({ title, description, value, onValueChange }: ToggleOptionProps) => {
    return (
        <View style={styles.optionWithToggle}>
            <View style={styles.optionInfo}>
                <Text style={styles.optionTitle}>{title}</Text>
                <Text style={styles.optionDesc}>{description}</Text>
            </View>
            <Switch
                value={value}
                onValueChange={onValueChange}
                trackColor={{ false: '#ccc', true: '#30B1B1' }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    optionWithToggle: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    optionInfo: {
        flex: 1,
    },
    optionTitle: {
        fontWeight: '600',
        marginBottom: 3,
    },
    optionDesc: {
        fontSize: 14,
        color: '#666',
    },
});

export default ToggleOption;