import { Feather, Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const API_URL = "http://192.168.2.7:5000";

export default function CreatePostScreen() {
  const router = useRouter();
  const [textContent, setTextContent] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePost = async () => {
    setError("");

    if (!textContent.trim() && !mediaUrl.trim()) {
      setError("Escreva algo ou adicione uma imagem.");
      return;
    }

    setLoading(true);
    try {
      const token = await AsyncStorage.getItem("userToken");

      const body: any = {
        content_type: mediaUrl.trim() ? "image" : "text",
        text_content: textContent.trim() || undefined,
        media_url: mediaUrl.trim() || undefined,
      };

      const res = await fetch(`${API_URL}/api/posts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Erro ao publicar post.");
        return;
      }

      router.replace("/(tabs)/feed");
    } catch (err) {
      setError("Erro ao conectar ao servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={28} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Novo Post</Text>
        <TouchableOpacity
          style={[styles.publishButton, loading && { opacity: 0.6 }]}
          onPress={handlePost}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#FFF" />
          ) : (
            <Text style={styles.publishButtonText}>Publicar</Text>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.divider} />

      {/* Corpo */}
      <View style={styles.body}>
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarInitial}>A</Text>
        </View>

        <View style={styles.inputs}>
          <TextInput
            placeholder="O que você está pensando?"
            placeholderTextColor="#BDBDBD"
            style={styles.textInput}
            multiline
            value={textContent}
            onChangeText={setTextContent}
          />

          <View style={styles.mediaRow}>
            <Feather name="image" size={18} color="#92CCFF" />
            <TextInput
              placeholder="Cole o link de uma imagem (opcional)"
              placeholderTextColor="#BDBDBD"
              style={styles.mediaInput}
              value={mediaUrl}
              onChangeText={setMediaUrl}
              autoCapitalize="none"
            />
          </View>
        </View>
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    height: 60,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
  },
  publishButton: {
    backgroundColor: "#F2C900",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  publishButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#333",
  },
  divider: {
    height: 1,
    backgroundColor: "#E0E0E0",
  },
  body: {
    flexDirection: "row",
    padding: 16,
    flex: 1,
  },
  avatarPlaceholder: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#F2C900",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  avatarInitial: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFF",
  },
  inputs: {
    flex: 1,
  },
  textInput: {
    fontSize: 16,
    color: "#000",
    minHeight: 120,
    textAlignVertical: "top",
    marginBottom: 16,
  },
  mediaRow: {
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
    paddingTop: 12,
  },
  mediaInput: {
    flex: 1,
    fontSize: 14,
    color: "#000",
    marginLeft: 8,
  },
  errorText: {
    color: "red",
    textAlign: "center",
    marginBottom: 16,
    paddingHorizontal: 16,
  },
});
