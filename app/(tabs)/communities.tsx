import { ScrollView, View } from "react-native";
import SearchBar from "../../components/communities/SearchBar";
import CategoryTabs from "../../components/communities/CategoryTabs";
import CommunityCard from "../../components/communities/CommunityCard";
import { styles } from "../../styles/communities.styles";

export default function CommunitiesScreen() {
  return (
    <ScrollView style={styles.container}>
      <SearchBar />
      <CategoryTabs />
      <View style={styles.section}>
        <CommunityCard />
      </View>
    </ScrollView>
  );
}
