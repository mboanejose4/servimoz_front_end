import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { ActionButtonProps } from '../../../types';

const ActionButton = ({ title, onPress, isDelete = false }: ActionButtonProps) => {
    return (
        <TouchableOpacity
            style={[styles.btn, styles.btnOutline, isDelete && styles.deleteBtn]}
            onPress={onPress}
        >
            <Text style={[styles.btnOutlineText, isDelete && styles.deleteBtnText]}>
                {title}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    btn: {
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },
    btnOutline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '#30B1B1',
    },
    btnOutlineText: {
        color: '#30B1B1',
        fontWeight: '600',
    },
    deleteBtn: {
        borderColor: '#e74c3c',
    },
    deleteBtnText: {
        color: '#e74c3c',
        fontWeight: '600',
    },
});

export default ActionButton;