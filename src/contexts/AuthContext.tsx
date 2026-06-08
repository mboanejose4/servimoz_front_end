import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

// Interfaces
export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at?: string;
    created_at: string;
    updated_at: string;
    profile_photo_url?: string;
    favorites_count?: number;
    reviews_count?: number;
    checkins_count?: number;
}

export interface AuthResponse {
    message: string;
    access_token: string;
    token_type: string;
    user: User;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterData {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}

export interface AuthContextData {
    user: User | null;
    token: string | null;
    loading: boolean;
    profileData: User | null;
    register: (userData: RegisterData) => Promise<{ success: boolean; error?: any }>;
    login: (credentials: LoginCredentials) => Promise<{ success: boolean; error?: any }>;
    logout: () => Promise<void>;
    fetchProfile: () => Promise<void>;
    uploadProfilePhoto: (uri: string) => Promise<{ success: boolean; error?: any }>;
    updateProfile: (data: Partial<User>) => Promise<{ success: boolean; error?: any }>;
}

interface AuthProviderProps {
    children: ReactNode;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

// Use seu IP local para desenvolvimento
const API_URL = 'http://192.168.43.104:8000/api';

export const useAuth = (): AuthContextData => {
    return useContext(AuthContext);
};

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [profileData, setProfileData] = useState<User | null>(null);

    // Configurar axios globalmente
    useEffect(() => {
        axios.defaults.baseURL = API_URL;
        axios.defaults.headers.common['Accept'] = 'application/json';
        axios.defaults.headers.common['Content-Type'] = 'application/json';
    }, []);

    useEffect(() => {
        checkAuthStatus();
    }, []);

    const checkAuthStatus = async () => {
        try {
            const storedToken = await AsyncStorage.getItem('authToken');
            if (storedToken) {
                setToken(storedToken);
                axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
                await fetchProfile();
            }
        } catch (error) {
            console.error('Error checking auth status:', error);
            await AsyncStorage.removeItem('authToken');
        } finally {
            setLoading(false);
        }
    };

    const fetchProfile = async (): Promise<void> => {
        try {
            const response = await axios.get<User>('/user');
            setUser(response.data);
            setProfileData(response.data);
        } catch (error) {
            console.error('Error fetching profile:', error);
            throw error;
        }
    };

    const register = async (userData: RegisterData): Promise<{ success: boolean; error?: any }> => {
        try {
            setLoading(true);
            const response = await axios.post<AuthResponse>('/register', userData);

            const { access_token, user: newUser } = response.data;

            await AsyncStorage.setItem('authToken', access_token);
            setToken(access_token);
            setUser(newUser);
            setProfileData(newUser);
            axios.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;

            return { success: true };
        } catch (error: any) {
            console.error('Registration error:', error);

            let errorMessage = 'Erro no registro';
            if (error.response?.data?.errors) {
                errorMessage = Object.values(error.response.data.errors).flat().join('\n');
            } else if (error.response?.data?.message) {
                errorMessage = error.response.data.message;
            } else if (error.request) {
                errorMessage = 'Servidor não respondeu. Verifique sua conexão.';
            }

            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    };

    const login = async (credentials: LoginCredentials): Promise<{ success: boolean; error?: any }> => {
        try {
            setLoading(true);
            const response = await axios.post<AuthResponse>('/login', credentials);

            const { access_token, user: loggedUser } = response.data;

            await AsyncStorage.setItem('authToken', access_token);
            setToken(access_token);
            setUser(loggedUser);
            setProfileData(loggedUser);
            axios.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;

            return { success: true };
        } catch (error: any) {
            console.error('Login error:', error);

            let errorMessage = 'Erro no login';
            if (error.response?.status === 401) {
                errorMessage = 'Email ou senha incorretos';
            } else if (error.response?.data?.message) {
                errorMessage = error.response.data.message;
            } else if (error.request) {
                errorMessage = 'Servidor não respondeu. Verifique sua conexão.';
            }

            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        try {
            if (token) {
                await axios.post('/logout');
            }
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            await AsyncStorage.removeItem('authToken');
            setToken(null);
            setUser(null);
            setProfileData(null);
            delete axios.defaults.headers.common['Authorization'];
        }
    };

    const uploadProfilePhoto = async (uri: string): Promise<{ success: boolean; error?: any }> => {
        try {
            console.log('Iniciando upload da foto:', uri);

            const formData = new FormData();

            // Extrair nome do arquivo da URI
            let filename = uri.split('/').pop() || 'profile.jpg';

            // Determinar o tipo MIME
            let match = /\.(\w+)$/.exec(filename);
            let type = match ? `image/${match[1]}` : 'image/jpeg';

            formData.append('profile_photo', {
                uri: uri,
                name: filename,
                type: type,
            } as any);

            console.log('Enviando FormData:', formData);

            const response = await axios.post('/profile/photo', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            console.log('Upload bem-sucedido:', response.data);

            // Atualizar os dados do perfil após o upload
            await fetchProfile();

            return { success: true };
        } catch (error: any) {
            console.error('Erro detalhado no upload:', error);

            // Log mais detalhado do erro
            if (error.response) {
                console.error('Resposta do servidor:', error.response.data);
                console.error('Status do erro:', error.response.status);
            }

            let errorMessage = 'Erro no upload da foto';
            if (error.response?.data?.errors) {
                errorMessage = Object.values(error.response.data.errors).flat().join('\n');
            } else if (error.response?.data?.message) {
                errorMessage = error.response.data.message;
            } else if (error.request) {
                errorMessage = 'Servidor não respondeu. Verifique sua conexão.';
            }

            return { success: false, error: errorMessage };
        }
    };

    const updateProfile = async (data: Partial<User>): Promise<{ success: boolean; error?: any }> => {
        try {
            const response = await axios.put('/profile', data);

            // Atualizar os dados do perfil após a atualização
            await fetchProfile();

            return { success: true };
        } catch (error: any) {
            console.error('Update profile error:', error);

            let errorMessage = 'Erro ao atualizar perfil';
            if (error.response?.data?.errors) {
                errorMessage = Object.values(error.response.data.errors).flat().join('\n');
            } else if (error.response?.data?.message) {
                errorMessage = error.response.data.message;
            } else if (error.request) {
                errorMessage = 'Servidor não respondeu. Verifique sua conexão.';
            }

            return { success: false, error: errorMessage };
        }
    };

    return (
        <AuthContext.Provider value={{
            user,
            token,
            loading,
            profileData,
            register,
            login,
            logout,
            fetchProfile,
            uploadProfilePhoto,
            updateProfile
        }}>
            {children}
        </AuthContext.Provider>
    );
};