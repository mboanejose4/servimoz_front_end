import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

interface HeaderProps {
    logoSource: any;
    appName: string;
}

const Header: React.FC<HeaderProps> = ({ logoSource, appName }) => {
    return (
        <View style={styles.header}>
            <View style={styles.logo}>
                <View style={styles.logoIcon}>
                    <Image
                        source={logoSource}
                        style={{ width: '100%', height: '100%', resizeMode: 'cover' }}
                    />
                </View>
                <Text style={styles.logoText}>{appName}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
        marginTop: 10
    },
    logo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logoIcon: {
        width: 40,
        height: 40,
        marginTop: 20,
        borderRadius: 40,
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoText: {
        fontSize: 18,
        marginTop: 15,
        fontWeight: 'bold',
        color: '#30B1B1',
        marginLeft: 10,
    },
});

export default Header;