import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Alert,
    SafeAreaView,
    Switch,
    TouchableOpacity,
    Modal,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import FilterOptions from './FilterOptions';
import NotificationGroup from './NotificationGroup';
import EmptyState from './EmptyState';
import { Notification, FilterOption, NotificationType } from './types';

const NotificationsScreen: React.FC = () => {
    const navigation = useNavigation();
    const [showSettingsModal, setShowSettingsModal] = useState(false);
    const [notifications, setNotifications] = useState<Notification[]>([
        {
            id: 1,
            type: "system",
            title: "Bem-vindo ao ServiMoz!",
            description: "Sua conta foi criada com sucesso. Explore os melhores locais de Moçambique.",
            time: "2023-10-15T14:30:00",
            read: false
        },
        {
            id: 2,
            type: "promotion",
            title: "Oferta Especial esta semana",
            description: "Desconto de 20% em todos os restaurantes parceiros. Válido até sexta-feira.",
            time: "2023-10-15T12:15:00",
            read: false
        },
        {
            id: 3,
            type: "update",
            title: "Nova funcionalidade disponível",
            description: "Agora você pode salvar seus locais favoritos para acesso rápido.",
            time: "2023-10-14T16:45:00",
            read: true
        },
        {
            id: 4,
            type: "security",
            title: "Verificação de segurança",
            description: "Detectamos um novo login na sua conta. Foi você?",
            time: "2023-10-14T10:20:00",
            read: true
        },
        {
            id: 5,
            type: "promotion",
            title: "Weekend especial na praia",
            description: "Resorts à beira-mar com 30% de desconto neste fim de semana.",
            time: "2023-10-13T09:30:00",
            read: true
        },
        {
            id: 6,
            type: "system",
            title: "Atualização do aplicativo",
            description: "Uma nueva versão do ServiMoz está disponível para download.",
            time: "2023-10-12T15:40:00",
            read: true
        },
        {
            id: 7,
            type: "update",
            title: "Seu perfil está completo!",
            description: "Você adicionou todas as informações necessárias ao seu perfil.",
            time: "2023-10-11T20:15:00",
            read: true
        }
    ]);
    const [filteredNotifications, setFilteredNotifications] = useState<Notification[]>(notifications);
    const [selectedFilter, setSelectedFilter] = useState<FilterOption>('all');
    const [settings, setSettings] = useState({
        emailNotifications: true,
        pushNotifications: true,
        promotions: true,
        systemUpdates: true
    });

    // Função para formatar a data
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - date.getTime());
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) {
            return "Hoje";
        } else if (diffDays === 1) {
            return "Ontem";
        } else if (diffDays < 7) {
            return `Há ${diffDays} dias`;
        } else {
            return date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' });
        }
    };

    // Função para formatar a hora
    const formatTime = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    };

    // Aplicar filtro
    const applyFilter = (filter: FilterOption) => {
        let result = notifications;

        if (filter === 'unread') {
            result = notifications.filter(notification => !notification.read);
        } else if (filter !== 'all') {
            const typeMap: Record<string, NotificationType> = {
                'system': 'system',
                'promotion': 'promotion',
                'update': 'update'
            };
            result = notifications.filter(notification => notification.type === typeMap[filter]);
        }

        setFilteredNotifications(result);
        setSelectedFilter(filter);
    };

    // Marcar notificação como lida
    const markAsRead = (id: number) => {
        const updatedNotifications = notifications.map(notification =>
            notification.id === id ? { ...notification, read: true } : notification
        );
        setNotifications(updatedNotifications);
        applyFilter(selectedFilter);
    };

    // Marcar todas como lidas
    const markAllAsRead = () => {
        const updatedNotifications = notifications.map(notification => ({
            ...notification,
            read: true
        }));
        setNotifications(updatedNotifications);
        applyFilter(selectedFilter);
        Alert.alert('Sucesso', 'Todas as notificações foram marcadas como lidas.');
    };

    // Excluir uma notificação
    const deleteNotification = (id: number) => {
        Alert.alert(
            'Excluir Notificação',
            'Tem certeza que deseja excluir esta notificação?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Excluir',
                    style: 'destructive',
                    onPress: () => {
                        const updatedNotifications = notifications.filter(notification => notification.id !== id);
                        setNotifications(updatedNotifications);
                        applyFilter(selectedFilter);
                    }
                }
            ]
        );
    };

    const renderNotificationGroups = () => {
        const groupedNotifications: Record<string, Notification[]> = {};

        filteredNotifications.forEach((notification) => {
            const date = new Date(notification.time).toDateString();
            if (!groupedNotifications[date]) {
                groupedNotifications[date] = [];
            }
            groupedNotifications[date].push(notification);
        });

        return Object.keys(groupedNotifications)
            .sort((a, b) => new Date(b).getTime() - new Date(a).getTime())
            .map((date) => {
                const formattedDate = formatDate(date);

                return (
                    <NotificationGroup
                        key={date}
                        date={formattedDate}
                        notifications={groupedNotifications[date]}
                        onMarkAsRead={markAsRead}
                        onDelete={deleteNotification}
                        formatTime={formatTime}
                    />
                );
            });
    };

    const deleteAllNotifications = () => {
        Alert.alert(
            'Eliminar Todas as Notificações',
            'Tem certeza que deseja eliminar todas as notificações? Esta ação não pode ser desfeita.',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Eliminar Tudo',
                    style: 'destructive',
                    onPress: () => {
                        setNotifications([]);
                        setFilteredNotifications([]);
                        Alert.alert('Sucesso', 'Todas as notificações foram eliminadas.');
                    }
                }
            ]
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>

                {/* Botão de configurações */}
                <TouchableOpacity
                    style={styles.settingsButton}
                    onPress={() => setShowSettingsModal(true)}
                >
                    <Ionicons name="settings" size={24} color="#fff" />
                </TouchableOpacity>
            </View>

            <View style={styles.pageTitle}>
                <Text style={styles.pageTitleText}>Notificações</Text>
                <TouchableOpacity
                    style={styles.actionButton}
                    onPress={markAllAsRead}
                >
                    <Ionicons name="checkmark-done" size={16} color="#fff" />
                    <Text style={styles.actionButtonText}>Marcar como lidas</Text>
                </TouchableOpacity>
            </View>

            <FilterOptions
                selectedFilter={selectedFilter}
                onFilterChange={applyFilter}
            />

            <ScrollView style={styles.notificationsList}>
                {filteredNotifications.length === 0 ? (
                    <EmptyState />
                ) : (
                    renderNotificationGroups()
                )}
            </ScrollView>

            {/* Modal de configurações */}
            <Modal
                visible={showSettingsModal}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setShowSettingsModal(false)}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Configurações de Notificação</Text>
                            <TouchableOpacity
                                onPress={() => setShowSettingsModal(false)}
                                style={styles.closeButton}
                            >
                                <Ionicons name="close" size={24} color="#333" />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.settingItem}>
                            <View style={styles.settingInfo}>
                                <Text style={styles.settingName}>Notificações por Email</Text>
                                <Text style={styles.settingDesc}>Receba notificações por email</Text>
                            </View>
                            <Switch
                                value={settings.emailNotifications}
                                onValueChange={(value) => setSettings({ ...settings, emailNotifications: value })}
                                trackColor={{ false: '#767577', true: '#30B1B1' }}
                            />
                        </View>

                        <View style={styles.settingItem}>
                            <View style={styles.settingInfo}>
                                <Text style={styles.settingName}>Notificações por Push</Text>
                                <Text style={styles.settingDesc}>Receba notificações no seu dispositivo</Text>
                            </View>
                            <Switch
                                value={settings.pushNotifications}
                                onValueChange={(value) => setSettings({ ...settings, pushNotifications: value })}
                                trackColor={{ false: '#767577', true: '#30B1B1' }}
                            />
                        </View>

                        <View style={styles.settingItem}>
                            <View style={styles.settingInfo}>
                                <Text style={styles.settingName}>Promoções e Ofertas</Text>
                                <Text style={styles.settingDesc}>Receba ofertas exclusivas</Text>
                            </View>
                            <Switch
                                value={settings.promotions}
                                onValueChange={(value) => setSettings({ ...settings, promotions: value })}
                                trackColor={{ false: '#767577', true: '#30B1B1' }}
                            />
                        </View>

                        <View style={styles.settingItem}>
                            <View style={styles.settingInfo}>
                                <Text style={styles.settingName}>Atualizações do Sistema</Text>
                                <Text style={styles.settingDesc}>Notificações importantes do ServiMoz</Text>
                            </View>
                            <Switch
                                value={settings.systemUpdates}
                                onValueChange={(value) => setSettings({ ...settings, systemUpdates: value })}
                                trackColor={{ false: '#767577', true: '#30B1B1' }}
                            />
                        </View>

                        <TouchableOpacity
                            style={styles.deleteAllButton}
                            onPress={deleteAllNotifications}
                        >
                            <Ionicons name="trash-outline" size={20} color="#e74c3c" />
                            <Text style={styles.deleteAllText}>Eliminar Todas as Notificações</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingTop: 15,
        paddingBottom: 10,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#30B1B1',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 25
    },
    settingsButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#30B1B1',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 25
    },
    pageTitle: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 15,
        marginBottom: 15,
    },
    pageTitleText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#30B1B1',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
    },
    actionButtonText: {
        marginLeft: 5,
        fontSize: 14,
        color: 'white',
    },
    notificationsList: {
        flex: 1,
        paddingHorizontal: 15,
    },
    // Estilos para o modal
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 20,
        width: '90%',
        maxWidth: 400,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        flex: 1,
    },
    closeButton: {
        padding: 5,
    },
    settingItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    settingInfo: {
        flex: 1,
    },
    settingName: {
        fontWeight: '500',
        marginBottom: 3,
        color: '#333',
    },
    settingDesc: {
        fontSize: 12,
        color: '#666',
    },
    deleteAllButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#ffe6e6',
        padding: 15,
        borderRadius: 10,
        marginTop: 20,
        borderWidth: 1,
        borderColor: '#e74c3c',
    },
    deleteAllText: {
        color: '#e74c3c',
        fontWeight: 'bold',
        marginLeft: 10,
    },
});

export default NotificationsScreen;