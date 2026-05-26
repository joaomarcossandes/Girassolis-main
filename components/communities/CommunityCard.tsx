import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../../styles/communities.styles";
export default function CommunityCard() {
  return (
    <View>
      {/* TÍTULOS */}
      <View style={styles.topTitles}>
        <View style={styles.titleRow}>
          <View style={styles.blueCircle}>
            <Ionicons
              name="star-outline"
              size={24}
              color="#FFF"
            />
          </View>
          <Text style={styles.sectionTitle}>
            Recomendados
          </Text>
        </View>
        <View style={styles.titleRow}>
          <View style={styles.yellowCircle}>
            <Ionicons
              name="star-outline"
              size={24}
              color="#FFF"
            />
          </View>
          <Text style={styles.sectionTitle}>
            Para você
          </Text>
        </View>
      </View>
      {/* CONTEÚDO */}
      <View style={styles.communityContent}>
        <View style={styles.imagePlaceholder} />
        <View style={styles.infoContainer}>
          <Text style={styles.communityName}>
            Nome da comunidade
          </Text>
          <Text style={styles.infoText}>idioma:</Text>
          <Text style={styles.infoText}>categoria:</Text>
          <Text style={styles.infoText}>tipo:</Text>
          <Text style={styles.infoText}>criada em:</Text>
          <Text style={styles.infoText}>país:</Text>
          <Text style={styles.infoText}>moderadores:</Text>
          <View style={styles.descriptionBox}>
            <Text style={styles.descriptionText}>
              Descrição...
            </Text>
          </View>
        </View>
      </View>
      {/* FÓRUM */}
      <View style={styles.forumBox}>
        <Text style={styles.forumTitle}>Fórum:</Text>
        <View style={styles.forumLine} />
      </View>
      {/* BOTÃO */}
      <TouchableOpacity style={styles.joinButton}>
        <Text style={styles.joinButtonText}>
          Juntar-se
        </Text>
      </TouchableOpacity>
    </View>
  );
}