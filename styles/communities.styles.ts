import { StyleSheet } from "react-native";
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    paddingTop: 60,
    paddingHorizontal: 15,
  },
  searchContainer: {
    backgroundColor: "#ECECEC",
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 55,
    flexDirection: "row",
    alignItems: "center",
  },
  searchInput: {
    marginLeft: 10,
    fontSize: 22,
    flex: 1,
  },
  tabsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 25,
    marginBottom: 25,
  },
  yellowTab: {
    backgroundColor: "#FFD400",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 30,
  },
  blueTab: {
    backgroundColor: "#9FD0FF",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 30,
  },
  tabText: {
    fontSize: 18,
    fontWeight: "500",
  },
  section: {
    marginTop: 10,
  },
  topTitles: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  blueCircle: {
    width: 50,
    height: 50,
    borderRadius: 30,
    backgroundColor: "#9FD0FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  yellowCircle: {
    width: 50,
    height: 50,
    borderRadius: 30,
    backgroundColor: "#FFD400",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "500",
  },
  communityContent: {
    flexDirection: "row",
  },
  imagePlaceholder: {
    width: 140,
    height: 300,
    backgroundColor: "#DDD",
    borderRadius: 15,
  },
  infoContainer: {
    flex: 1,
    marginLeft: 15,
  },
  communityName: {
    fontSize: 24,
    fontWeight: "600",
    marginBottom: 10,
  },
  infoText: {
    fontSize: 17,
    color: "#777",
  },
  descriptionBox: {
    borderWidth: 1,
    borderColor: "#FFD400",
    height: 120,
    marginTop: 10,
    padding: 10,
  },
  descriptionText: {
    fontSize: 18,
    color: "#555",
  },
  forumBox: {
    borderWidth: 1,
    borderColor: "#FFD400",
    height: 220,
    marginTop: 25,
    padding: 10,
  },
  forumTitle: {
    fontSize: 22,
    fontWeight: "500",
  },
  forumLine: {
    height: 1,
    backgroundColor: "#AAA",
    marginTop: 10,
  },
  joinButton: {
    backgroundColor: "#FFD400",
    alignSelf: "flex-end",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 15,
    marginTop: 25,
    marginBottom: 40,
  },
  joinButtonText: {
    fontSize: 22,
    fontWeight: "500",
  },
});