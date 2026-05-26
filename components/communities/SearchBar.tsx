import { View, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../../styles/communities.styles";
export default function SearchBar() {
  return (
    <View style={styles.searchContainer}>
      <Ionicons name="search" size={28} color="#777" />
      <TextInput
        placeholder="Buscar"
        placeholderTextColor="#777"
        style={styles.searchInput}
      />
    </View>
  );
}