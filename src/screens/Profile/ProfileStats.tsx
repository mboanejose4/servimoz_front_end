import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { UserProfile } from '../../types/index';

interface ProfileStatsProps {
    userData: UserProfile;
}

const ProfileStats: React.FC<ProfileStatsProps> = ({ userData }) => {
    return (
        <View style={styles.profileStats}>
            <View style={styles.stat}>
                <Text style={styles.statNumber}>{userData.favorites}</Text>
                <Text style={styles.statLabel}>Favoritos</Text>
            </View>
            <View style={styles.stat}>
                <Text style={styles.statNumber}>{userData.reviews}</Text>
                <Text style={styles.statLabel}>Avaliações</Text>
            </View>
            <View style={styles.stat}>
                <Text style={styles.statNumber}>{userData.checkins}</Text>
                <Text style={styles.statLabel}>Pontos Visitados</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    profileStats: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        marginVertical: 20,
    },
    stat: {
        alignItems: 'center',
    },
    statNumber: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#30B1B1',
    },
    statLabel: {
        fontSize: 12,
        color: '#666',
    },
});

export default ProfileStats;