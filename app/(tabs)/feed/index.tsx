import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import FeedPostCard from "./FeedPostCard";
import { useFeed } from "./UseFeed";

export default function FeedScreen() {
  const { feedPosts, loading } = useFeed();
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.headerContainer}>
        <View style={styles.logoContainer}>
          <Text style={{ fontSize: 32 }}>🌻</Text>
        </View>

        <View style={styles.searchSection}>
          <Feather
            name="search"
            size={20}
            color="#999"
            style={styles.searchIcon}
          />
          <TextInput
            placeholder="Buscar"
            placeholderTextColor="#999"
            style={styles.searchInput}
          />
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity>
            <Feather name="menu" size={28} color="#F2C900" />
          </TouchableOpacity>
          <View style={styles.authButtons}>
            <TouchableOpacity
              style={[styles.btnAuth, { backgroundColor: "#F2C900" }]}
            >
              <Text style={styles.btnAuthText}>Entrar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.btnAuth, { backgroundColor: "#92CCFF" }]}
            >
              <Text style={styles.btnAuthText}>Criar conta</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.filterRow}>
          <TouchableOpacity
            style={[styles.filterTab, { backgroundColor: "#92CCFF" }]}
          >
            <Text style={[styles.filterTabText, { color: "#FFF" }]}>
              Página Inicial
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterTab, { backgroundColor: "#F2C900" }]}
          >
            <Text style={styles.filterTabText}>Seguindo</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterTab, { backgroundColor: "#F2C900" }]}
          >
            <Text style={styles.filterTabText}>Favoritos</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.divider} />
      </View>

      {loading ? (
        <ActivityIndicator
          size="large"
          color="#F2C900"
          style={{ marginTop: 40 }}
        />
      ) : (
        <ScrollView
          contentContainerStyle={styles.feedScroll}
          showsVerticalScrollIndicator={false}
        >
          {feedPosts.length === 0 ? (
            <Text style={styles.emptyText}>Nenhum post encontrado.</Text>
          ) : (
            feedPosts.map((post: any) => (
              <FeedPostCard key={post._id} post={post} />
            ))
          )}
        </ScrollView>
      )}

      {/* Botão flutuante de criar post */}
      <TouchableOpacity
        style={styles.fabButton}
        onPress={() => router.push("/(tabs)/feed/CreatePost")}
      >
        <Feather name="plus" size={28} color="#333" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  headerContainer: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 8,
  },
  searchSection: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 40,
    marginBottom: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#000",
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  authButtons: {
    flexDirection: "row",
  },
  btnAuth: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 10,
    marginLeft: 10,
    minWidth: 90,
    alignItems: "center",
  },
  btnAuthText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  filterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  filterTab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: "center",
    marginHorizontal: 4,
  },
  filterTabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  divider: {
    height: 1,
    backgroundColor: "#E0E0E0",
    marginTop: 4,
  },
  feedScroll: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    marginTop: 40,
    fontSize: 16,
  },
  fabButton: {
    position: "absolute",
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#F2C900",
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
});
