import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface MenuItemProps {
    icon: string;
    title: string;
    desc: string;
    lib: React.ComponentType<any>;
    onPress: () => void;
}

const MenuItem: React.FC<MenuItemProps> = ({ icon, title, desc, lib: IconComponent, onPress }) => {
    return (
        <TouchableOpacity
            style={styles.menuItem}
            onPress={onPress}
        >
            <View style={styles.menuIcon}>
                <IconComponent name={icon} size={24} color="#30B1B1" />
            </View>
            <View style={styles.menuContent}>
                <Text style={styles.menuTitle}>{title}</Text>
                <Text style={styles.menuDesc}>{desc}</Text>
            </View>
            <View style={styles.menuArrow}>
                <Ionicons name="chevron-forward" size={20} color="#ccc" />
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    menuIcon: {
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: '#eaf0ff',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    menuContent: {
        flex: 1,
    },
    menuTitle: {
        fontSize: 16,
        marginBottom: 3,
    },
    menuDesc: {
        fontSize: 12,
        color: '#666',
    },
    menuArrow: {},
});

export default MenuItem;