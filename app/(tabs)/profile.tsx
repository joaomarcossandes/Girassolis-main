import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  RefreshControl
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ProfileScreen() {
  const [profileData, setProfileData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const API_BASE = process.env.EXPO_PUBLIC_API_URL || 'http://192.168.2.7:5000/api';

  const fetchProfile = async () => {
    try {
      const token = await AsyncStorage.getItem("userToken");
      const res = await fetch(`${API_BASE}/auth/profile`, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setProfileData(data.data);
      }
    } catch (err) {
      console.error("Erro ao buscar dados do perfil:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchProfile();
  };

  if (loading || !profileData) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FFD400" />
      </View>
    );
  }

  const user = profileData.user;
  const posts = profileData.posts || [];

  const defaultAvatar = "https://cdn-icons-png.flaticon.com/512/149/149071.png";
  const userAvatar = user?.profile_info?.avatar || defaultAvatar;

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#FFD400"]} />
      }
    >
      {/* MENU */}
      <View style={styles.menuContainer}>
        <Ionicons name="menu" size={34} color="#FFD400" />
      </View>

      {/* PERFIL */}
      <View style={styles.profileContainer}>
        <Image
          source={{ uri: userAvatar }}
          style={styles.avatar}
        />
        <Text style={styles.name}>{user?.display_name || "Usuário"}</Text>
        <Text style={styles.username}>@{user?.username || "username"}</Text>
        <Text style={styles.bio}>{user?.profile_info?.bio || "Nenhuma biografia definida ainda."}</Text>

        {/* BOTÕES */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Editar perfil</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Compartilhar perfil</Text>
          </TouchableOpacity>
        </View>

        {/* ESTATÍSTICAS */}
        <View style={styles.statsContainer}>
          <View style={styles.stat}>
            <Text style={styles.number}>0</Text>
            <Text style={styles.label}>seguidores</Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.stat}>
            <Text style={styles.number}>0</Text>
            <Text style={styles.label}>seguindo</Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.stat}>
            <Text style={styles.number}>{profileData?.postsCount || 0}</Text>
            <Text style={styles.label}>posts</Text>
          </View>
        </View>
      </View>

      {/* LINHA DE DIVISÃO */}
      <View style={styles.line} />

      {/* SEÇÃO DINÂMICA DE POSTS */}
      {posts.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📭</Text>
          <Text style={styles.emptyTitle}>Nenhum post por aqui ainda</Text>
          <Text style={styles.emptySubtitle}>O que você está pensando? Compartilhe seu primeiro post com a comunidade!</Text>
          <TouchableOpacity style={styles.createPostButton}>
            <Text style={styles.createPostButtonText}>Criar meu primeiro post</Text>
          </TouchableOpacity>
        </View>
      ) : (
        posts.map((post: any) => (
          <View key={post._id} style={styles.postCard}>
            <View style={styles.postHeader}>
              <Image
                source={{ uri: userAvatar }}
                style={styles.postAvatar}
              />
              <View>
                <Text style={styles.postName}>{user?.display_name}</Text>
                <Text style={styles.postUser}>@{user?.username}</Text>
              </View>
            </View>

            {post.text_content ? (
              <Text style={styles.description}>{post.text_content}</Text>
            ) : null}

            {post.media_url ? (
              <Image source={{ uri: post.media_url }} style={styles.postImage} />
            ) : null}

            <View style={styles.postStatsRow}>
              <View style={styles.postStatItem}>
                <Ionicons name="heart-outline" size={20} color="#666" />
                <Text style={styles.postStatText}>{post.stats?.likes || 0}</Text>
              </View>
              <View style={styles.postStatItem}>
                <Ionicons name="chatbubble-outline" size={19} color="#666" />
                <Text style={styles.postStatText}>{post.stats?.comments || 0}</Text>
              </View>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F4F4",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F4F4F4",
  },
  menuContainer: {
    marginTop: 60,
    marginLeft: 20,
  },
  profileContainer: {
    alignItems: "center",
    marginTop: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#FFD400",
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 15,
  },
  username: {
    fontSize: 16,
    color: "#777",
    marginTop: 5,
  },
  bio: {
    fontSize: 16,
    color: "#555",
    marginTop: 20,
    paddingHorizontal: 30,
    textAlign: "center",
  },
  buttonContainer: {
    flexDirection: "row",
    marginTop: 25,
    gap: 15,
  },
  button: {
    backgroundColor: "#FFD400",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
  },
  statsContainer: {
    flexDirection: "row",
    marginTop: 30,
    alignItems: "center",
  },
  stat: {
    alignItems: "center",
    width: 100,
  },
  number: {
    fontSize: 20,
    fontWeight: "bold",
  },
  label: {
    fontSize: 14,
    color: "#666",
  },
  separator: {
    width: 1,
    height: 40,
    backgroundColor: "#CCC",
  },
  line: {
    height: 1,
    backgroundColor: "#DDD",
    marginHorizontal: 20,
    marginTop: 25,
    marginBottom: 10,
  },
  postCard: {
    backgroundColor: "#FFF",
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  postAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
  },
  postName: {
    fontSize: 16,
    fontWeight: "600",
  },
  postUser: {
    color: "#777",
    fontSize: 14,
  },
  description: {
    fontSize: 16,
    color: "#222",
    marginTop: 12,
    lineHeight: 22,
  },
  postImage: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    marginTop: 12,
    backgroundColor: "#EEE",
  },
  postStatsRow: {
    flexDirection: "row",
    marginTop: 14,
    gap: 20,
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
    paddingTop: 10,
  },
  postStatItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  postStatText: {
    fontSize: 14,
    color: "#666",
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 50,
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#777",
    textAlign: "center",
    marginTop: 8,
    lineHeight: 20,
  },
  createPostButton: {
    backgroundColor: "#FFD400",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
    marginTop: 20,
  },
  createPostButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#000",
  },
});