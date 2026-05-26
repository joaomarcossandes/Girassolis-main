import { Feather, FontAwesome } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function PostCard({ post }: { post: any }) {
  if (!post) return null;
  return (
    <View style={styles.postCard}>
      <View style={styles.postHeader}>
        {post.author_avatar ? (
          <Image
            source={{ uri: post.author_avatar }}
            style={styles.postAvatar}
          />
        ) : (
          <View style={[styles.postAvatar, styles.avatarFallback]}>
            <Text style={styles.avatarInitial}>
              {post.author_name?.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}
        <View>
          <Text style={styles.postProfileName}>{post.author_name}</Text>
          <Text style={styles.postUsername}>
            {new Date(post.created_at).toLocaleDateString("pt-BR")}
          </Text>
        </View>
      </View>

      {post.text_content ? (
        <Text style={styles.postDescription}>{post.text_content}</Text>
      ) : null}

      {post.media_url ? (
        <Image source={{ uri: post.media_url }} style={styles.postImage} />
      ) : null}

      <View style={styles.interactionBar}>
        <View style={styles.interactionLeft}>
          <TouchableOpacity style={styles.iconAction}>
            <Feather name="heart" size={18} color="#666" />
            <Text style={styles.actionCount}>{post.stats?.likes ?? 0}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconAction}>
            <FontAwesome name="comment-o" size={18} color="#666" />
            <Text style={styles.actionCount}>{post.stats?.comments ?? 0}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.interactionRight}>
          <TouchableOpacity style={styles.iconActionRight}>
            <Feather name="bookmark" size={18} color="#666" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconActionRight}>
            <Feather name="alert-triangle" size={18} color="#666" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  postCard: {
    marginBottom: 24,
    backgroundColor: "#FFF",
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  postAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  avatarFallback: {
    backgroundColor: "#F2C900",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInitial: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFF",
  },
  postProfileName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  postUsername: {
    fontSize: 12,
    color: "#666",
    marginTop: -2,
  },
  postDescription: {
    fontSize: 14,
    color: "#333",
    marginBottom: 8,
    paddingLeft: 2,
  },
  postImage: {
    width: "100%",
    height: 260,
    borderRadius: 16,
    resizeMode: "cover",
  },
  interactionBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    paddingHorizontal: 4,
  },
  interactionLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  interactionRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconAction: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 16,
  },
  actionCount: {
    fontSize: 12,
    color: "#666",
    marginLeft: 4,
  },
  iconActionRight: {
    marginLeft: 12,
  },
});
