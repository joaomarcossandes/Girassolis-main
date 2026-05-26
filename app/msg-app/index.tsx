import React, { useState, useEffect, useRef } from 'react';
import {
    StyleSheet,
    Text,
    View,
    Image,
    TextInput,
    ScrollView,
    SafeAreaView,
    TouchableOpacity,
    Platform,
    StatusBar
} from 'react-native';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { io } from 'socket.io-client';

export default function ChatScreen() {
    const router = useRouter();
    const { receiverId, name } = useLocalSearchParams();
    const scrollViewRef = useRef<ScrollView>(null);

    const [text, setText] = useState('');
    const [messages, setMessages] = useState<any[]>([]);
    const [currentUserId, setCurrentUserId] = useState<string | null>(null);
    const socketRef = useRef<any>(null);

    const avatarUrl = 'https://i.pinimg.com/474x/21/9e/ae/219eaea67aafa864db091919ce3f5d82.jpg';
    const API_BASE = process.env.EXPO_PUBLIC_API_URL || 'http://192.168.2.7:5000/api';

    useEffect(() => {
        const initializeChat = async () => {
            try {
                const userDataStr = await AsyncStorage.getItem('userData');
                let userId = null;
                if (userDataStr) {
                    const userData = JSON.parse(userDataStr);
                    userId = userData._id || userData.id;
                    setCurrentUserId(userId);
                }

                // 2. Carrega o histórico antigo (HTTP)
                await fetchMessages();

                // 3. Conecta ao WebSocket do Back-end
                const SOCKET_URL = API_BASE.replace('/api', '');
                socketRef.current = io(SOCKET_URL);

                if (userId) {
                    socketRef.current.emit('join', userId);
                }

                socketRef.current.on('newMessage', (newMessage: any) => {
                    if (newMessage.senderId === receiverId) {
                        setMessages((prev) => [...prev, newMessage]);
                    }
                });

            } catch (err) {
                console.error("Erro ao inicializar chat em tempo real:", err);
            }
        };

        initializeChat();

        return () => {
            if (socketRef.current) {
                socketRef.current.disconnect();
            }
        };
    }, [receiverId]);

    const fetchMessages = async () => {
        try {
            const token = await AsyncStorage.getItem('userToken');
            const res = await fetch(`${API_BASE}/auth/messages/${receiverId}`, {
                method: 'GET',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setMessages(data.data);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleSendMessage = async () => {
        if (!text.trim()) return;

        const messageContent = text.trim();
        setText('');

        const temporaryMessage = {
            _id: String(Date.now()),
            senderId: currentUserId,
            receiverId: receiverId,
            content: messageContent,
            createdAt: new Date().toISOString()
        };

        setMessages((prev) => [...prev, temporaryMessage]);

        try {
            const token = await AsyncStorage.getItem('userToken');
            const res = await fetch(`${API_BASE}/auth/messages`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    receiverId: receiverId,
                    content: messageContent
                })
            });

            const data = await res.json();
            if (!res.ok || !data.success) {
                console.error('Erro ao enviar mensagem no servidor');
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar barStyle="dark-content" backgroundColor="#F2C900" />

            <View style={styles.header}>
                <TouchableOpacity style={styles.headerLeft} onPress={() => router.back()}>
                    <Ionicons name="chevron-back" size={28} color="#000" />
                    <Image source={{ uri: avatarUrl }} style={styles.avatarHeader} />
                    <View>
                        <Text style={styles.profileName}>{name || 'Usuário'}</Text>
                        <Text style={styles.profileStatus}>Online</Text>
                    </View>
                </TouchableOpacity>

                <View style={styles.headerIcons}>
                    <TouchableOpacity style={styles.iconButton}>
                        <Feather name="phone" size={22} color="#000" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.iconButton}>
                        <Feather name="video" size={24} color="#000" />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView
                ref={scrollViewRef}
                contentContainerStyle={styles.chatContainer}
                showsVerticalScrollIndicator={false}
                onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
            >
                {messages.map((msg, index) => {
                    const isMyMessage = msg.senderId === currentUserId;

                    if (isMyMessage) {
                        return (
                            <View key={msg._id || index} style={styles.sentContainer}>
                                <View style={styles.sentBubble}>
                                    <Text style={styles.sentText}>{msg.content}</Text>
                                </View>
                            </View>
                        );
                    } else {
                        return (
                            <View key={msg._id || index} style={styles.receivedGroup}>
                                <Image source={{ uri: avatarUrl }} style={styles.avatarChat} />
                                <View style={styles.receivedBlock}>
                                    <View style={styles.receivedBubble}>
                                        <Text style={styles.receivedText}>{msg.content}</Text>
                                    </View>
                                </View>
                            </View>
                        );
                    }
                })}
            </ScrollView>

            <View style={styles.inputContainer}>
                <View style={styles.inputWrapper}>
                    <TextInput
                        placeholder="Mensagem..."
                        placeholderTextColor="#999"
                        style={styles.input}
                        value={text}
                        onChangeText={setText}
                        onSubmitEditing={handleSendMessage}
                    />
                    <View style={styles.inputIcons}>
                        {text.trim().length > 0 ? (
                            <TouchableOpacity style={styles.inputIconBtn} onPress={handleSendMessage}>
                                <Ionicons name="send" size={22} color="#2F95DC" />
                            </TouchableOpacity>
                        ) : (
                            <>
                                <TouchableOpacity style={styles.inputIconBtn}>
                                    <Feather name="mic" size={22} color="#666" />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.inputIconBtn}>
                                    <MaterialCommunityIcons name="emoticon-happy-outline" size={24} color="#666" />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.inputIconBtn}>
                                    <Feather name="image" size={22} color="#666" />
                                </TouchableOpacity>
                            </>
                        )}
                    </View>
                </View>
            </View>

            <View style={styles.iphoneHomeIndicator} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        height: 70,
        backgroundColor: '#F2C900',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
        boxSizing: 'content-box',
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    avatarHeader: {
        width: 44,
        height: 44,
        borderRadius: 22,
        marginHorizontal: 10,
    },
    profileName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000000',
    },
    profileStatus: {
        fontSize: 12,
        color: '#665400',
    },
    headerIcons: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconButton: {
        marginLeft: 20,
        padding: 4,
    },
    chatContainer: {
        paddingHorizontal: 16,
        paddingVertical: 16,
    },
    sentContainer: {
        alignItems: 'flex-end',
        marginBottom: 10,
    },
    sentBubble: {
        backgroundColor: '#92CCFF',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        borderBottomRightRadius: 20,
        maxWidth: '75%',
        alignSelf: 'flex-end',
    },
    sentText: {
        color: '#FFFFFF',
        fontSize: 16,
    },
    receivedGroup: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        marginBottom: 14,
    },
    avatarChat: {
        width: 36,
        height: 36,
        borderRadius: 18,
        marginRight: 8,
        marginBottom: 2,
    },
    receivedBlock: {
        flex: 1,
        alignItems: 'flex-start',
    },
    receivedBubble: {
        backgroundColor: '#F2C900',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 18,
        marginBottom: 6,
        maxWidth: '80%',
        alignSelf: 'flex-start',
    },
    receivedText: {
        color: '#000000',
        fontSize: 16,
    },
    inputContainer: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        backgroundColor: '#FFF',
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 24,
        paddingHorizontal: 16,
        backgroundColor: '#FFF',
        height: 48,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: '#000',
        paddingRight: 8,
    },
    inputIcons: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    inputIconBtn: {
        marginLeft: 12,
    },
    iphoneHomeIndicator: {
        height: Platform.OS === 'ios' ? 14 : 6,
        backgroundColor: '#FFF',
    }
});