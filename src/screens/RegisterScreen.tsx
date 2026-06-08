import { Link } from 'expo-router';
import React, { useState, useEffect } from 'react';
import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    Image
} from 'react-native';
import { RegisterData, useAuth } from '../contexts/AuthContext';
import { Ionicons } from '@expo/vector-icons';
const logoSource = require('@/assets/images/meulogo_crop.png');

const RegisterScreen: React.FC = () => {
    const [name, setName] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [passwordConfirmation, setPasswordConfirmation] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [focusedField, setFocusedField] = useState<string | null>(null);
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [showPasswordConfirmation, setShowPasswordConfirmation] = useState<boolean>(false);

    // Estados para validação em tempo real
    const [passwordError, setPasswordError] = useState<string>('');
    const [confirmationError, setConfirmationError] = useState<string>('');
    const [passwordsMatch, setPasswordsMatch] = useState<boolean>(false);

    const { register: registerUser } = useAuth();

    // Efeito para validar senha em tempo real
    useEffect(() => {
        if (password.length > 0 && password.length < 8) {
            setPasswordError('A senha deve ter pelo menos 8 caracteres');
        } else {
            setPasswordError('');
        }
    }, [password]);

    // Efeito para validar confirmação de senha em tempo real
    useEffect(() => {
        if (passwordConfirmation.length > 0) {
            if (password !== passwordConfirmation) {
                setConfirmationError('As senhas não coincidem');
                setPasswordsMatch(false);
            } else {
                setConfirmationError('');
                setPasswordsMatch(true);
            }
        } else {
            setConfirmationError('');
            setPasswordsMatch(false);
        }
    }, [password, passwordConfirmation]);

    const handleRegister = async (): Promise<void> => {
        // Validações básicas
        if (!name || !email || !password || !passwordConfirmation) {
            Alert.alert('Erro', 'Por favor, preencha todos os campos');
            return;
        }

        if (passwordError) {
            Alert.alert('Erro', passwordError);
            return;
        }

        if (confirmationError) {
            Alert.alert('Erro', confirmationError);
            return;
        }

        if (password !== passwordConfirmation) {
            Alert.alert('Erro', 'As senhas não coincidem');
            return;
        }

        // Validação de email simples
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            Alert.alert('Erro', 'Por favor, insira um endereço de email válido');
            return;
        }

        const registerData: RegisterData = {
            name,
            email,
            password,
            password_confirmation: passwordConfirmation,
        };

        setLoading(true);

        try {
            const result = await registerUser(registerData);

            if (result.success) {
                Alert.alert('Sucesso', 'Registro efetuado com sucesso!');
                setName('');
                setEmail('');
                setPassword('');
                setPasswordConfirmation('');
            } else {
                let errorMessage = 'Falha no registro';
                if (result.error && typeof result.error === 'object') {
                    if (result.error.errors) {
                        errorMessage = Object.values(result.error.errors).flat().join('\n');
                    } else if (result.error.message) {
                        errorMessage = result.error.message;
                    }
                } else if (typeof result.error === 'string') {
                    errorMessage = result.error;
                }
                Alert.alert('Erro', errorMessage);
            }
        } catch (error) {
            console.error("Erro no handleRegister:", error);
            Alert.alert('Erro', 'Ocorreu um erro inesperado');
        } finally {
            setLoading(false);
        }
    };

    const toggleShowPassword = () => {
        setShowPassword(!showPassword);
    };

    const toggleShowPasswordConfirmation = () => {
        setShowPasswordConfirmation(!showPasswordConfirmation);
    };

    return (
        <View style={styles.container}>
             <View style={styles.logoContainer}>
                            <Image
                                source={logoSource}
                                style={styles.logoIcon}
                            />
                        </View>
            <Text style={styles.title}>Criar Conta</Text>
            {/*<Text style={styles.subtitle}>Cadastre-se para começar</Text>*/}

            <TextInput
                style={[
                    styles.input,
                    focusedField === 'name' && styles.inputFocused,
                ]}
                placeholder="Nome Completo"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
                editable={!loading}
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField(null)}
            />

            <TextInput
                style={[
                    styles.input,
                    focusedField === 'email' && styles.inputFocused,
                ]}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                editable={!loading}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
            />

            <View style={[
                styles.passwordContainer,
                focusedField === 'password' && styles.inputFocused,
                passwordError ? styles.inputError : null
            ]}>
                <TextInput
                    style={styles.passwordInput}
                    placeholder="Senha (mínimo 8 caracteres)"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    editable={!loading}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                />
                <TouchableOpacity onPress={toggleShowPassword} style={styles.eyeIcon}>
                    <Ionicons
                        name={showPassword ? 'eye-off' : 'eye'}
                        size={24}
                        color="#777"
                    />
                </TouchableOpacity>
            </View>
            {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}

            <View style={[
                styles.passwordContainer,
                focusedField === 'passwordConfirmation' && styles.inputFocused,
                confirmationError ? styles.inputError : null,
                passwordsMatch ? styles.inputSuccess : null
            ]}>
                <TextInput
                    style={styles.passwordInput}
                    placeholder="Confirmar Senha"
                    value={passwordConfirmation}
                    onChangeText={setPasswordConfirmation}
                    secureTextEntry={!showPasswordConfirmation}
                    editable={!loading}
                    onFocus={() => setFocusedField('passwordConfirmation')}
                    onBlur={() => setFocusedField(null)}
                />
                <TouchableOpacity onPress={toggleShowPasswordConfirmation} style={styles.eyeIcon}>
                    <Ionicons
                        name={showPasswordConfirmation ? 'eye-off' : 'eye'}
                        size={24}
                        color="#777"
                    />
                </TouchableOpacity>
                {passwordsMatch && (
                    <Ionicons
                        name="checkmark-circle"
                        size={24}
                        color="#30B1B1"
                        style={styles.checkIcon}
                    />
                )}
            </View>
            {confirmationError ? <Text style={styles.errorText}>{confirmationError}</Text> : null}

            <TouchableOpacity
                style={[styles.button, loading && styles.buttonDisabled]}
                onPress={handleRegister}
                disabled={loading}
            >
                {loading ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={styles.buttonText}>Criar Conta</Text>
                )}
            </TouchableOpacity>

            <View style={styles.loginContainer}>
                <Text style={styles.loginText}>Já tem uma conta? </Text>
                <Link href="/login" asChild>
                    <TouchableOpacity disabled={loading}>
                        <Text style={styles.loginLink}>Entrar</Text>
                    </TouchableOpacity>
                </Link>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 30,
    },
    logoIcon: {
        width: 100,
        height: 100,
        borderRadius: 50,
        overflow: 'hidden',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
        color: '#333',
    },
    subtitle: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 30,
        color: '#666',
    },
    input: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 8,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    inputFocused: {
        borderColor: '#30B1B1',
        borderWidth: 1,
    },
    inputError: {
        borderColor: 'red',
    },
    inputSuccess: {
        borderColor: '#30B1B1',
    },
    passwordContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 8,
        marginBottom: 5,
        borderWidth: 1,
        borderColor: '#ddd',
        position: 'relative',
    },
    passwordInput: {
        flex: 1,
        padding: 15,
    },
    eyeIcon: {
        padding: 10,
    },
    checkIcon: {
        marginRight: 10,
    },
    button: {
        backgroundColor: '#30B1B1',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 20,
        marginTop: 10,
    },
    buttonDisabled: {
        opacity: 0.6,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    loginContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    loginText: {
        color: '#333',
    },
    loginLink: {
        color: '#30B1B1',
        fontWeight: 'bold',
    },
    errorText: {
        color: 'red',
        fontSize: 12,
        marginBottom: 10,
        marginLeft: 5,
    },
});

export default RegisterScreen;