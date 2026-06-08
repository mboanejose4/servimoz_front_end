import React, { useState } from 'react';
import {
    View,
    Text,
    Modal,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ChangePasswordModalProps } from '../../../types';


const ChangePasswordModal = ({ visible, onClose, onChangePassword }: ChangePasswordModalProps) => {
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showOldPassword, setShowOldPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleConfirm = () => {
        onChangePassword(oldPassword, newPassword, confirmPassword);
        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('');
    };

    const isDisabled = newPassword !== confirmPassword || newPassword.length === 0;

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.modalOverlay}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                    style={styles.modal}
                >
                    <Text style={styles.modalTitle}>Alterar Senha</Text>

                    {/* Senha Antiga */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.inputLabel}>Senha Antiga</Text>
                        <View style={styles.passwordInput}>
                            <TextInput
                                style={styles.input}
                                secureTextEntry={!showOldPassword}
                                value={oldPassword}
                                onChangeText={setOldPassword}
                                placeholder="Digite sua senha atual"
                            />
                            <TouchableOpacity onPress={() => setShowOldPassword(!showOldPassword)}>
                                <Ionicons
                                    name={showOldPassword ? "eye-off" : "eye"}
                                    size={20}
                                    color="#777"
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Nova Senha */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.inputLabel}>Nova Senha</Text>
                        <View style={styles.passwordInput}>
                            <TextInput
                                style={styles.input}
                                secureTextEntry={!showNewPassword}
                                value={newPassword}
                                onChangeText={setNewPassword}
                                placeholder="Digite a nova senha"
                            />
                            <TouchableOpacity onPress={() => setShowNewPassword(!showNewPassword)}>
                                <Ionicons
                                    name={showNewPassword ? "eye-off" : "eye"}
                                    size={20}
                                    color="#777"
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Confirmar Senha */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.inputLabel}>Confirmar Senha</Text>
                        <View style={styles.passwordInput}>
                            <TextInput
                                style={styles.input}
                                secureTextEntry={!showConfirmPassword}
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                placeholder="Confirme a nova senha"
                            />
                            <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                                <Ionicons
                                    name={showConfirmPassword ? "eye-off" : "eye"}
                                    size={20}
                                    color="#777"
                                />
                            </TouchableOpacity>
                        </View>

                        {/* Validação de senha */}
                        {confirmPassword.length > 0 && (
                            <View style={styles.validationContainer}>
                                {newPassword === confirmPassword ? (
                                    <View style={styles.validationSuccess}>
                                        <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
                                        <Text style={styles.validationSuccessText}>As senhas coincidem</Text>
                                    </View>
                                ) : (
                                    <View style={styles.validationError}>
                                        <Ionicons name="close-circle" size={16} color="#F44336" />
                                        <Text style={styles.validationErrorText}>As senhas não coincidem</Text>
                                    </View>
                                )}
                            </View>
                        )}
                    </View>

                    <View style={styles.modalButtons}>
                        <TouchableOpacity
                            style={[styles.modalBtn, styles.modalBtnCancel]}
                            onPress={onClose}
                        >
                            <Text style={styles.modalBtnCancelText}>Cancelar</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.modalBtn, styles.modalBtnConfirm, isDisabled && styles.disabledBtn]}
                            onPress={handleConfirm}
                            disabled={isDisabled}
                        >
                            <Text style={styles.modalBtnConfirmText}>Confirmar</Text>
                        </TouchableOpacity>
                    </View>
                </KeyboardAvoidingView>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modal: {
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 20,
        width: '100%',
        maxWidth: 400,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 20,
        elevation: 5,
    },
    modalTitle: {
        fontSize: 20,
        marginBottom: 15,
        textAlign: 'center',
        fontWeight: 'bold',
    },
    inputContainer: {
        marginBottom: 15,
    },
    inputLabel: {
        fontSize: 16,
        marginBottom: 5,
        fontWeight: '600',
    },
    passwordInput: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingHorizontal: 10,
    },
    input: {
        flex: 1,
        paddingVertical: 10,
        fontSize: 16,
    },
    validationContainer: {
        marginTop: 5,
        flexDirection: 'row',
        alignItems: 'center',
    },
    validationSuccess: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    validationSuccessText: {
        color: '#4CAF50',
        marginLeft: 5,
        fontSize: 14,
    },
    validationError: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    validationErrorText: {
        color: '#F44336',
        marginLeft: 5,
        fontSize: 14,
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
    },
    modalBtn: {
        padding: 12,
        borderRadius: 8,
        minWidth: 100,
        alignItems: 'center',
    },
    modalBtnCancel: {
        backgroundColor: '#f0f0f0',
    },
    modalBtnCancelText: {
        color: '#333',
        fontWeight: '600',
    },
    modalBtnConfirm: {
        backgroundColor: '#30B1B1',
    },
    modalBtnConfirmText: {
        color: 'white',
        fontWeight: '600',
    },
    disabledBtn: {
        backgroundColor: '#ccc',
    },
});

export default ChangePasswordModal;