import ModeCard from "@/components/ModeCard";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { router } from "expo-router";
import { StyleSheet } from "react-native";

export default function LearningModeScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Choose Learning Mode</ThemedText>

      <ModeCard
        title="📖 Read with AI"
        description="Helps you read difficult text."
        onPress={() => router.push("/reading")}
      />

      <ModeCard
        title="🎤 Listen & Learn"
        description="Converts lessons into speech."
        onPress={() => router.push("/listening")}
      />

      <ModeCard
        title="🖼️ Visual Learning"
        description="Easy-to-understand visual explanations."
        onPress={() => router.push("/visual")}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    lineHeight: 42,
  },
  card: {
    width: "90%",
    padding: 16,
    marginTop: 20,
    borderRadius: 12,
    borderWidth: 1,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 6,
  },
});
