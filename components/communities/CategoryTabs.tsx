import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "../../styles/communities.styles";
export default function CategoryTabs() {
  return (
    <View style={styles.tabsContainer}>
      <TouchableOpacity style={styles.yellowTab}>
        <Text style={styles.tabText}>Tudo</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.blueTab}>
        <Text style={styles.tabText}>Comunidades</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.yellowTab}>
        <Text style={styles.tabText}>Não lidos</Text>
      </TouchableOpacity>
    </View>
  );
}