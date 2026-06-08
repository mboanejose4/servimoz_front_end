import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    SafeAreaView,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { Ionicons, FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import ProfileHeader from './ProfileHeader';
import ProfilePhoto from './ProfilePhoto';
import ProfileStats from './ProfileStats';
import MenuItem from './MenuItem';
import PhotoOptionsModal from './PhotoOptionsModal';
import PhotoViewModal from './PhotoViewModal';
import { MenuItem as MenuItemType } from '../../types/index';
import { useAuth } from '../../contexts/AuthContext';

const ProfileScreen = () => {
    const router = useRouter();
    const { user, profileData, logout, uploadProfilePhoto, fetchProfile } = useAuth();

    const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
    const [showPhotoOptions, setShowPhotoOptions] = useState(false);
    const [showChangePhotoOptions, setShowChangePhotoOptions] = useState(false);
    const [showPhotoView, setShowPhotoView] = useState(false);
    const [refreshing, setRefreshing] = useState(false);

    // Atualizar a foto local quando os dados do perfil mudarem
    useEffect(() => {
        if (profileData?.profile_photo_url) {
            setProfilePhoto(profileData.profile_photo_url);
        }
    }, [profileData]);

    const handleAction = async (title: string) => {
        if (title === 'Privacidade e Segurança') {
            router.push('/privacy');
        } else if (title === 'Meus Favoritos') {
            router.push('/favoritesV1');
        } else if (title === 'Minhas Avaliações') {
            router.push('/review');
        } else if (title === 'Histórico de Buscas') {
            router.push('/searchhistory');
        } else if (title === 'Notificações') {
            router.push('/notifications');
        } else if (title === 'Ajuda e Suporte') {
            router.push('/helpAndSupport');
        } else if (title === 'Terminar Sessão') {
            Alert.alert('Terminar Sessão', 'Tem certeza que deseja sair?', [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Sair',
                    onPress: async () => {
                        await logout();
                        router.replace('/login');
                    }
                }
            ]);
        } else {
            Alert.alert('Ação', `Funcionalidade de ${title} será implementada aqui!`);
        }
    };

    const handlePhotoChange = () => {
        setShowPhotoOptions(true);
    };

    const pickImageFromGallery = async () => {
        setShowPhotoOptions(false);

        // Solicitar permissões
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permissão necessária', 'Precisamos de acesso à sua galeria para escolher uma foto.');
            return;
        }

        // Abrir a galeria - API CORRIGIDA
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images, // Forma correta
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });

        if (!result.canceled) {
            const { success, error } = await uploadProfilePhoto(result.assets[0].uri);
            if (!success) {
                Alert.alert('Erro', error);
            }
        }
    };

    const takePhotoWithCamera = async () => {
        setShowPhotoOptions(false);

        // Solicitar permissões
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permissão necessária', 'Precisamos de acesso à sua câmera para tirar uma foto.');
            return;
        }

        // Abrir a câmera - API CORRIGIDA
        let result = await ImagePicker.launchCameraAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images, // Forma correta
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });

        if (!result.canceled) {
            const { success, error } = await uploadProfilePhoto(result.assets[0].uri);
            if (!success) {
                Alert.alert('Erro', error);
            }
        }
    };

    const viewPhoto = () => {
        if (profilePhoto) {
            setShowPhotoView(true);
        } else {
            Alert.alert('Sem Foto de Perfil', 'Você ainda não definiu uma foto de perfil.');
        }
        setShowPhotoOptions(false);
    };

    // Definição completa do array menuItems
    const menuItems: MenuItemType[] = [
        {
            icon: 'heart',
            title: 'Meus Favoritos',
            desc: 'Locais que você salvou como favoritos',
            lib: FontAwesome
        },
        {
            icon: 'star',
            title: 'Minhas Avaliações',
            desc: 'Avaliações que você fez',
            lib: FontAwesome
        },
        {
            icon: 'history',
            title: 'Histórico de Buscas',
            desc: 'Seu histórico de pesquisas',
            lib: FontAwesome
        },
        {
            icon: 'notifications',
            title: 'Notificações',
            desc: 'Gerir notificações',
            lib: Ionicons
        },
        {
            icon: 'shield',
            title: 'Privacidade e Segurança',
            desc: 'Gerir sua privacidade',
            lib: Ionicons
        },
        {
            icon: 'help-circle',
            title: 'Ajuda e Suporte',
            desc: 'Central de ajuda',
            lib: Ionicons
        },
        {
            icon: 'log-out',
            title: 'Terminar Sessão',
            desc: 'Sair da sua conta',
            lib: Ionicons
        },
    ];

    const photoOptions = [
        {
            icon: 'camera',
            text: 'Alterar Foto',
            onPress: () => setShowChangePhotoOptions(true),
        },
        {
            icon: 'eye',
            text: 'Ver Foto',
            onPress: viewPhoto,
        },
    ];

    const changePhotoOptions = [
        {
            icon: 'images',
            text: 'Carregar da Galeria',
            onPress: pickImageFromGallery,
        },
        {
            icon: 'camera',
            text: 'Tirar Foto',
            onPress: takePhotoWithCamera,
        },
    ];

    // Dados do usuário para exibição
    const userData = {
        name: user?.name || "Carregando...",
        email: user?.email || "Carregando...",
        favorites: profileData?.favorites_count || 0,
        reviews: profileData?.reviews_count || 0,
        checkins: profileData?.checkins_count || 0
    };

    return (
        <SafeAreaView style={styles.container}>
            <ProfileHeader
                logoSource={require('@/assets/images/meulogo_crop.png')}
                appName="ServiMoz"
            />

            <ScrollView style={styles.scrollView}>
                {/* Profile Section */}
                <View style={styles.profileSection}>
                    <ProfilePhoto
                        photoUri={profilePhoto}
                        onChangePhoto={handlePhotoChange}
                    />
                    <Text style={styles.profileName}>{userData.name}</Text>
                    <Text style={styles.profileEmail}>{userData.email}</Text>

                    <ProfileStats userData={userData} />
                </View>

                {/* Menu Options */}
                <View style={styles.menuOptions}>
                    {menuItems.map((item, index) => (
                        <MenuItem
                            key={index}
                            icon={item.icon}
                            title={item.title}
                            desc={item.desc}
                            lib={item.lib}
                            onPress={() => handleAction(item.title)}
                        />
                    ))}
                </View>
            </ScrollView>

            {/* Modal para opções da foto */}
            <PhotoOptionsModal
                visible={showPhotoOptions}
                onClose={() => setShowPhotoOptions(false)}
                options={photoOptions}
            />

            {/* Modal para opções de alteração de foto */}
            <PhotoOptionsModal
                visible={showChangePhotoOptions}
                onClose={() => setShowChangePhotoOptions(false)}
                options={changePhotoOptions}
            />

            {/* Modal para visualizar a foto */}
            <PhotoViewModal
                visible={showPhotoView}
                photoUri={profilePhoto}
                onClose={() => setShowPhotoView(false)}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    scrollView: {
        flex: 1,
    },
    profileSection: {
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 20,
        margin: 15,
        marginBottom: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    profileName: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    profileEmail: {
        color: '#666',
        marginBottom: 15,
    },
    menuOptions: {
        backgroundColor: 'white',
        borderRadius: 15,
        margin: 15,
        marginBottom: 70,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: '#666',
    },
});

export default ProfileScreen;