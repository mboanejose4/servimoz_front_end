import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    ScrollView,
    Alert,
    Platform
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

const BookingScreen: React.FC = () => {
    const router = useRouter();
    const params = useLocalSearchParams();

    // Parâmetros recebidos da tela anterior
    const placeId = params.placeId as string;
    const placeName = params.placeName as string;
    const serviceId = params.serviceId as string;
    const serviceName = params.serviceName as string;

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [date, setDate] = useState(new Date());
    const [time, setTime] = useState(new Date());
    const [notes, setNotes] = useState('');
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);

    const handleDateChange = (event: any, selectedDate?: Date) => {
        setShowDatePicker(Platform.OS === 'ios');
        if (selectedDate) {
            setDate(selectedDate);
        }
    };

    const handleTimeChange = (event: any, selectedTime?: Date) => {
        setShowTimePicker(Platform.OS === 'ios');
        if (selectedTime) {
            setTime(selectedTime);
        }
    };

    const handleSubmit = () => {
        // Validação básica
        if (!name || !email || !phone) {
            Alert.alert('Erro', 'Por favor, preencha todos os campos obrigatórios.');
            return;
        }

        // Aqui você implementaria a lógica para enviar a reserva para a API
        Alert.alert(
            'Reserva Solicitada',
            `Sua reserva para ${serviceName} no ${placeName} foi solicitada com sucesso!\n\nData: ${date.toLocaleDateString()}\nHora: ${time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
            [
                {
                    text: 'OK',
                    onPress: () => {
                        // Navegar de volta ou para outra tela
                        router.back();
                    }
                }
            ]
        );
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => router.back()}
                >
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Solicitar Reserva</Text>
                <View style={styles.headerRight} />
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Detalhes da Reserva</Text>
                <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Local:</Text>
                    <Text style={styles.detailValue}>{placeName}</Text>
                </View>
                <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Serviço:</Text>
                    <Text style={styles.detailValue}>{serviceName}</Text>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Seus Dados</Text>

                <Text style={styles.label}>Nome completo *</Text>
                <TextInput
                    style={styles.input}
                    value={name}
                    onChangeText={setName}
                    placeholder="Digite seu nome completo"
                />

                <Text style={styles.label}>Email *</Text>
                <TextInput
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                    placeholder="Digite seu email"
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <Text style={styles.label}>Telefone *</Text>
                <TextInput
                    style={styles.input}
                    value={phone}
                    onChangeText={setPhone}
                    placeholder="Digite seu telefone"
                    keyboardType="phone-pad"
                />
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Data e Hora</Text>

                <Text style={styles.label}>Data *</Text>
                <TouchableOpacity
                    style={styles.input}
                    onPress={() => setShowDatePicker(true)}
                >
                    <Text>{date.toLocaleDateString()}</Text>
                </TouchableOpacity>

                {showDatePicker && (
                    <DateTimePicker
                        value={date}
                        mode="date"
                        display="default"
                        onChange={handleDateChange}
                        minimumDate={new Date()}
                    />
                )}

                <Text style={styles.label}>Hora *</Text>
                <TouchableOpacity
                    style={styles.input}
                    onPress={() => setShowTimePicker(true)}
                >
                    <Text>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
                </TouchableOpacity>

                {showTimePicker && (
                    <DateTimePicker
                        value={time}
                        mode="time"
                        display="default"
                        onChange={handleTimeChange}
                    />
                )}
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Observações (Opcional)</Text>
                <TextInput
                    style={[styles.input, styles.textArea]}
                    value={notes}
                    onChangeText={setNotes}
                    placeholder="Alguma observação especial?"
                    multiline
                    numberOfLines={4}
                />
            </View>

            <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                <Text style={styles.submitButtonText}>Confirmar Reserva</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 15,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    backButton: {
        marginRight: 15,
        backgroundColor: '#30B1B1',
        borderRadius: 50
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        paddingTop: 15,
        paddingBottom: 10
    },
    headerRight: {
        width: 30, // Para equilibrar o layout
    },
    section: {
        backgroundColor: 'white',
        padding: 15,
        marginBottom: 10,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    detailRow: {
        flexDirection: 'row',
        marginBottom: 10,
    },
    detailLabel: {
        fontWeight: 'bold',
        width: 80,
    },
    detailValue: {
        flex: 1,
    },
    label: {
        fontSize: 16,
        marginBottom: 5,
        fontWeight: '600',
    },
    input: {
        backgroundColor: '#f9f9f9',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        marginBottom: 15,
    },
    textArea: {
        minHeight: 100,
        textAlignVertical: 'top',
    },
    submitButton: {
        backgroundColor: 'transparent',
        margin: 15,
        alignItems: 'center',
        marginBottom: 60,
    },
    submitButtonContent: {
        padding: 15,
    },
    submitButtonText: {
        color: '#30B1B1',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default BookingScreen;