// components/NotificationItem.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Notification, NotificationType } from './types';

interface NotificationItemProps {
    item: Notification;
    onPress: () => void;
    onDelete: () => void;
    formatTime: (dateString: string) => string;
}

type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];

const NotificationItem: React.FC<NotificationItemProps> = ({
    item,
    onPress,
    onDelete,
    formatTime,
}) => {
    const getNotificationIcon = (type: NotificationType): { name: IoniconsName; color: string } => {
        switch (type) {
            case 'system':
                return { name: 'information-circle', color: '#30B1B1' };
            case 'promotion':
                return { name: 'pricetag', color: '#f39c12' };
            case 'security':
                return { name: 'shield-checkmark', color: '#e74c3c' };
            case 'update':
                return { name: 'refresh', color: '#27ae60' };
            default:
                return { name: 'notifications', color: '#30B1B1' };
        }
    };

    const icon = getNotificationIcon(item.type);

    return (
        <TouchableOpacity
            style={[styles.notificationItem, !item.read && styles.unreadNotification]}
            onPress={onPress}
        >
            <View style={[styles.notificationIcon, { backgroundColor: `${icon.color}15` }]}>
                <Ionicons name={icon.name} size={20} color={icon.color} />
            </View>

            <View style={styles.notificationDetails}>
                <Text style={styles.notificationTitle}>{item.title}</Text>
                <Text style={styles.notificationDesc}>{item.description}</Text>
                <Text style={styles.notificationTime}>{formatTime(item.time)}</Text>
            </View>

            {!item.read && <View style={styles.notificationBadge} />}

            <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
                <Ionicons name="trash-outline" size={18} color="#999" />
            </TouchableOpacity>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    notificationItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 15,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        position: 'relative',
    },
    unreadNotification: {
        backgroundColor: '#f0f7ff',
        borderLeftWidth: 4,
        borderLeftColor: '#2e86de',
    },
    notificationIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    notificationDetails: {
        flex: 1,
    },
    notificationTitle: {
        fontWeight: '500',
        marginBottom: 5,
        color: '#333',
    },
    notificationDesc: {
        fontSize: 14,
        color: '#666',
        marginBottom: 8,
        lineHeight: 20,
    },
    notificationTime: {
        fontSize: 12,
        color: '#999',
    },
    notificationBadge: {
        position: 'absolute',
        top: 15,
        right: 45,
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#e74c3c',
    },
    deleteButton: {
        padding: 5,
        marginLeft: 10,
    },
});

export default NotificationItem;