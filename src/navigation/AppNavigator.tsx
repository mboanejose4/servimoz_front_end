import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';

// Como estamos usando Expo Router, não precisamos do NavigationContainer
const AppNavigator: React.FC = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    // Retorna a tela apropriada baseada no estado de autenticação
    // O Expo Router vai lidar com a navegação
    return user ? <HomeScreen /> : <LoginScreen />;
};

export default AppNavigator;