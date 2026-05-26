import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Platform,
  StatusBar,
  ActivityIndicator
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useRef } from 'react';
import { io } from 'socket.io-client';

export default function MessagesListScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [contacts, setContacts] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const socketRef = useRef<any>(null);

  const API_BASE = process.env.EXPO_PUBLIC_API_URL || 'http://192.168.2.7:5000/api';

  const loadActiveChats = async (isSilent = false) => {
    try {
      if (!isSilent) setLoading(true);
      const token = await AsyncStorage.getItem('userToken');

      const res = await fetch(`${API_BASE}/auth/contacts`, {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setContacts(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const setupSocket = async () => {
      try {
        const userDataStr = await AsyncStorage.getItem('userData');
        const token = await AsyncStorage.getItem('userToken');
        let userId = null;

        if (userDataStr) {
          const userData = JSON.parse(userDataStr);
          userId = userData._id || userData.id;
        }

        if (!userId) return;

        const SOCKET_URL = API_BASE.replace('/api', '');
        socketRef.current = io(SOCKET_URL);

        socketRef.current.emit('join', userId);

        socketRef.current.on('newMessage', () => {
          loadActiveChats(true);
        });

      } catch (err) {
        console.error("Erro no socket da lista de contatos:", err);
      }
    };

    setupSocket();

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, []);

  useEffect(() => {
    loadActiveChats();
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (searchQuery.trim().length > 0) {
        setIsSearching(true);
        try {
          const token = await AsyncStorage.getItem('userToken');
          const res = await fetch(`${API_BASE}/auth/search?q=${searchQuery}`, {
            method: 'GET',
            headers: { 'Authorization': `Bearer ${token}` }
          });
          const data = await res.json();
          if (res.ok && data.success) {
            setSearchResults(data.data);
          }
        } catch (err) {
          console.error(err);
        } finally {
          setIsSearching(false);
        }
      } else {
        setSearchResults([]);
      }
    }, 350);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const listaExibida = searchQuery.trim().length > 0 ? searchResults : contacts;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={28} color="#000" />
        </TouchableOpacity>

        <View style={styles.titleContainer}>
          <Text style={styles.logoIcon}>🌻</Text>
          <Text style={styles.headerTitle}>Mensagens</Text>
        </View>

        <View style={{ width: 28 }} />
      </View>

      <View style={styles.searchSection}>
        <Feather name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          placeholder="Buscar"
          placeholderTextColor="#999"
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {isSearching && <ActivityIndicator size="small" color="#999" />}
      </View>

      <View style={styles.filterRow}>
        <TouchableOpacity style={[styles.filterTab, { backgroundColor: '#92CCFF' }]}>
          <Text style={[styles.filterTabText, { color: '#FFF' }]}>Tudo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.filterTab, { backgroundColor: '#F2C900' }]}>
          <Text style={styles.filterTabText}>Comunidades</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.filterTab, { backgroundColor: '#F2C900' }]}>
          <Text style={styles.filterTabText}>Não lidos</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.headerDivider} />

      {loading && !isSearching ? (
        <ActivityIndicator size="large" color="#FFD700" style={{ marginTop: 50 }} />
      ) : (
        <ScrollView contentContainerStyle={styles.listContainer} showsVerticalScrollIndicator={false}>
          {listaExibida.map((item: any) => (
            <View key={item._id}>
              <TouchableOpacity
                style={styles.chatItem}
                onPress={() => {
                  router.push({
                    pathname: '/msg-app',
                    params: { receiverId: item._id, name: item.display_name, username: item.username }
                  });
                }}
              >
                <View style={styles.avatarCircle}>
                  <Text style={styles.avatarText}>
                    {item.display_name ? item.display_name.charAt(0).toUpperCase() : 'U'}
                  </Text>
                </View>

                <View style={styles.chatInfo}>
                  <Text style={styles.profileName}>{item.display_name}</Text>

                  <View style={styles.messageRow}>
                    <Text style={styles.lastMessage}>@{item.username}</Text>
                  </View>
                </View>
              </TouchableOpacity>

              <View style={styles.rowDivider} />
            </View>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    height: 60,
    marginTop: 4,
  },
  backButton: {
    padding: 4,
  },
  titleContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoIcon: {
    fontSize: 28,
    lineHeight: 32,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginTop: -2,
  },
  searchSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 42,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  filterTab: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 20,
    marginHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterTabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
  },
  headerDivider: {
    height: 1,
    backgroundColor: '#EAEAEA',
    marginHorizontal: 16,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  avatarCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FFD700',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  chatInfo: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },
  profileName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 2,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lastMessage: {
    fontSize: 14,
    color: '#8E8E93',
  },
  rowDivider: {
    height: 1,
    backgroundColor: '#FFF0F5',
    marginLeft: 66,
  }
});