import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DeviceItemProps } from '../../../types';


const DeviceItem = ({ device, onRemove }: DeviceItemProps) => {
    return (
        <View style={[styles.deviceItem, device.current && styles.currentDevice]}>
            <View style={styles.deviceInfo}>
                <Text style={styles.deviceName}>
                    {device.name} {device.current && '(Este dispositivo)'}
                </Text>
                <Text style={styles.deviceDetails}>
                    {device.type} · {device.os}
                </Text>
                <Text style={styles.deviceDetails}>
                    Último acesso: {device.lastActive}
                </Text>
                <Text style={styles.deviceDetails}>
                    Localização: {device.location}
                </Text>
            </View>
            <View style={styles.deviceActions}>
                {!device.current && (
                    <TouchableOpacity
                        style={[styles.deviceActionBtn, styles.removeBtn]}
                        onPress={() => onRemove(device.id)}
                    >
                        <Ionicons name="close" size={14} color="#e53935" />
                        <Text style={styles.removeText}>Remover</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    deviceItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    currentDevice: {
        backgroundColor: '#f0f7ff',
        borderLeftWidth: 3,
        borderLeftColor: '#30B1B1',
    },
    deviceInfo: {
        flex: 1,
    },
    deviceName: {
        fontWeight: '600',
        marginBottom: 5,
    },
    deviceDetails: {
        fontSize: 14,
        color: '#666',
        marginBottom: 3,
    },
    deviceActions: {
        flexDirection: 'row',
        gap: 10,
    },
    deviceActionBtn: {
        backgroundColor: '#f0f0f0',
        borderWidth: 0,
        borderRadius: 5,
        padding: 8,
        flexDirection: 'row',
        alignItems: 'center',
    },
    removeBtn: {
        backgroundColor: '#ffebee',
    },
    removeText: {
        color: '#e53935',
        marginLeft: 5,
        fontSize: 14,
    },
});

export default DeviceItem;