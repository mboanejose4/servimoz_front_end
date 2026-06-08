// HelpAndSupport.tsx
import React, { useState } from 'react';
import { View, ScrollView, Linking, Alert, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import SearchBox from './SearchBox';
import HelpSection from './HelpSection';
import FAQItem from './FAQItem';
import ContactCard from './ContactCard';
import ResourceLink from './ResourceLink';
import { FAQItem as FAQItemType, ContactOption, ResourceLink as ResourceLinkType } from './types';

const HelpAndSupport: React.FC = () => {
    const navigation = useNavigation();
    const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    // const [activeTab, setActiveTab] = useState('help');

    const faqs: FAQItemType[] = [
        {
            question: 'Como adicionar um local aos meus favoritos?',
            answer: 'Para adicionar um local aos favoritos, navegue até a página do local e clique no ícone de coração. O local será salvo na sua seção de Favoritos para acesso rápido.'
        },
        {
            question: 'Como alterar minha foto de perfil?',
            answer: 'Vá para a sua página de perfil e clique na sua foto atual. Você terá a opção de tirar uma nova foto ou escolher uma da sua galeria. Clique em Salvar para confirmar as alterações.'
        },
        {
            question: 'Como faço para avaliar um local?',
            answer: 'Na página do local, role para baixo até a seção de avaliações e clique em "Avaliar". Você pode dar uma classificação por estrelas e escrever um comentário sobre sua experiência.'
        },
        {
            question: 'Como denunciar um local incorreto ou inadequado?',
            answer: 'Na página do local, clique no menu de três pontos no canto superior direito e selecione "Denunciar local". Escolha o motivo da denúncia e forneça detalhes adicionais se necessário.'
        }
    ];

    const contactOptions: ContactOption[] = [
        {
            icon: 'mail',
            title: 'Email de Suporte',
            description: 'Envie-nos um email e responderemos dentro de 24 horas',
            actionText: 'Enviar Email',
            onPress: () => Linking.openURL('mailto:suporte@servimoz.com?subject=Suporte ServiMoz')
        },
        {
            icon: 'call',
            title: 'Telefone',
            description: 'Ligue para nossa equipe de suporte durante o horário comercial',
            actionText: '+258 84 123 4567',
            onPress: () => {
                Alert.alert('Suporte', 'Ligando para o suporte...');
                // Linking.openURL('tel:+258841234567'); // Descomente para ligação real
            }
        },
        {
            icon: 'chatbubbles',
            title: 'Chat ao Vivo',
            description: 'Converse com nosso suporte em tempo real',
            actionText: 'Iniciar Chat',
            onPress: () => Alert.alert('Chat', 'Iniciando chat com o suporte...')
        }
    ];

    const resourceLinks: ResourceLinkType[] = [
        {
            icon: 'document-text',
            text: 'Guia do Usuário',
            onPress: () => Alert.alert('Recurso', 'Abrindo Guia do Usuário...')
        },
        {
            icon: 'videocam',
            text: 'Tutoriais em Vídeo',
            onPress: () => Alert.alert('Recurso', 'Abrindo Tutoriais em Vídeo...')
        },
        {
            icon: 'people',
            text: 'Comunidade',
            onPress: () => Alert.alert('Recurso', 'Abrindo Comunidade...')
        },
        {
            icon: 'newspaper',
            text: 'Blog e Dicas',
            onPress: () => Alert.alert('Recurso', 'Abrindo Blog e Dicas...')
        }
    ];

    const toggleFaq = (index: number) => {
        setExpandedFaq(expandedFaq === index ? null : index);
    };

    const filteredFaqs = searchTerm
        ? faqs.filter(faq =>
            faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
        )
        : faqs;

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Ajuda e Suporte</Text>
            </View>

            <ScrollView style={styles.scrollView}>
                <View style={styles.pageTitle}>
                    <Text style={styles.title}>Ajuda e Suporte</Text>
                    <Text style={styles.subtitle}>
                        Encontre respostas para suas perguntas ou entre em contato com nossa equipe de suporte
                    </Text>
                </View>

                <SearchBox
                    value={searchTerm}
                    onChangeText={setSearchTerm}
                    placeholder="Pesquisar ajuda..."
                />

                <HelpSection icon="help-circle" title="Perguntas Frequentes">
                    {filteredFaqs.map((faq, index) => (
                        <FAQItem
                            key={index}
                            faq={faq}
                            index={index}
                            isExpanded={expandedFaq === index}
                            onPress={toggleFaq}
                        />
                    ))}
                </HelpSection>

                <HelpSection icon="headset" title="Entre em Contato">
                    <View style={styles.contactOptions}>
                        {contactOptions.map((option, index) => (
                            <ContactCard key={index} option={option} />
                        ))}
                    </View>
                </HelpSection>

                <HelpSection icon="book" title="Recursos de Ajuda">
                    <View style={styles.resourceLinks}>
                        {resourceLinks.map((resource, index) => (
                            <ResourceLink key={index} resource={resource} />
                        ))}
                    </View>
                </HelpSection>


                <View style={styles.appInfo}>
                    <Text style={styles.appInfoTitle}>Informações do Aplicativo</Text>
                    <Text style={styles.appVersion}>ServiMoz Versão 2.3.1</Text>
                    <Text style={styles.appCopyright}>© 2023 ServiMoz. Todos os direitos reservados.</Text>
                </View>
            </ScrollView>
        </View>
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
        backgroundColor: '#30B1B1',
        paddingHorizontal: 15,
        paddingTop: 45,
        paddingBottom: 15,
    },
    backButton: {
        position: 'absolute',
        top: 35,
        left: 15,
        zIndex: 10,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#30B1B1',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
        textAlign: 'center',
    },
    scrollView: {
        flex: 1,
        padding: 15,
    },
    pageTitle: {
        alignItems: 'center',
        marginBottom: 25,
        marginTop: 70,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#30B1B1',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
    },

    contactOptions: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginTop: 20,
    },

    resourceLinks: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },

    appInfo: {
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#eaf0ff',
        borderRadius: 15,
        marginTop: 30,
    },
    appInfoTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#2e86de',
        marginBottom: 15,
    },
    appVersion: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    appCopyright: {
        fontSize: 14,
        color: '#666',
    },
});

export default HelpAndSupport;