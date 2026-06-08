// components/NotificationGroup.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Notification } from './types';
import NotificationItem from './NotificationItem';

interface NotificationGroupProps {
    date: string;
    notifications: Notification[];
    onMarkAsRead: (id: number) => void;
    onDelete: (id: number) => void;
    formatTime: (dateString: string) => string;
}

const NotificationGroup: React.FC<NotificationGroupProps> = ({
    date,
    notifications,
    onMarkAsRead,
    onDelete,
    formatTime,
}) => {
    return (
        <View style={styles.notificationGroup}>
            <Text style={styles.notificationDate}>{date}</Text>
            {notifications.map((notification) => (
                <NotificationItem
                    key={notification.id}
                    item={notification}
                    onPress={() => onMarkAsRead(notification.id)}
                    onDelete={() => onDelete(notification.id)}
                    formatTime={formatTime}
                />
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    notificationGroup: {
        marginBottom: 20,
    },
    notificationDate: {
        fontSize: 16,
        color: '#666',
        marginBottom: 10,
        paddingLeft: 10,
    },
});

export default NotificationGroup;