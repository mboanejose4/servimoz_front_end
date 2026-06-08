import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { useAuth } from '../src/contexts/AuthContext';

export default function Index() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

    // Redireciona baseado no estado de autenticação
    if (user) {
        return <Redirect href="/(tabs)/home" />;
    } else {
        return <Redirect href="/login" />;
        // return <Redirect href="/home" />;

    }
}