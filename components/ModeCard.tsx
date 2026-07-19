import { Pressable, StyleSheet } from "react-native";
import { ThemedText } from "./themed-text";

type ModeCardProps = {
  title: string;
  description: string;
  onPress: () => void;
};

export default function ModeCard({
  title,
  description,
  onPress,
}: ModeCardProps) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <ThemedText style={styles.cardTitle}>{title}</ThemedText>
      <ThemedText>{description}</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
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
