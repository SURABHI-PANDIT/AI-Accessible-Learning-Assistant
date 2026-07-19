import { ThemedText } from "@/components/themed-text";
import { askAI } from "@/services/aiservices";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";

export default function VisualScreen() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [fontSize, setFontSize] = useState(16);
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <ThemedText style={styles.title}>🖼️ Visual Learning</ThemedText>
      <View style={styles.fontControls}>
        <ThemedText style={styles.label}>Text Size</ThemedText>

        <Pressable
          style={[styles.smallButton, { backgroundColor: "#F59E0B" }]}
          onPress={() => setFontSize(Math.max(12, fontSize - 2))}
        >
          <ThemedText style={styles.buttonText}>A−</ThemedText>
        </Pressable>

        <Pressable
          style={[styles.smallButton, { backgroundColor: "#F59E0B" }]}
          onPress={() => setFontSize(Math.min(28, fontSize + 2))}
        >
          <ThemedText style={styles.buttonText}>A+</ThemedText>
        </Pressable>
      </View>
      <TextInput
        style={styles.input}
        placeholder="Paste or type text here..."
        multiline
        value={text}
        onChangeText={setText}
      />

      <Pressable
        style={styles.button}
        onPress={async () => {
          setLoading(true);
          setMessage("");
          setResult("");
          if (!text.trim()) {
            setMessage("Please enter some text first.");
            setLoading(false);
            return;
          }
          try {
            const visualExplanation = await askAI(`
              You are an AI tutor.

              Explain the following topic as an easy visual learning card.

              Rules:
              - Start with the topic name and one emoji.
              - Use short bullet points.
              - Use one emoji for each important point.
              - Keep each point to one sentence.
              - Give one imagination section.
              - Give one real-life analogy.
              - Give one simple example.
              - Do NOT use Markdown.
              - Use plain readable text with emojis.

              Topic:
              ${text}
              `);

            setResult(visualExplanation);
          } catch (error) {
            console.error(error);
            setMessage(
              "Unable to connect to AI. Please check your internet connection and try again.",
            );
          } finally {
            setLoading(false);
          }
        }}
      >
        <ThemedText style={styles.buttonText}>Generate Visual</ThemedText>
      </Pressable>
      {loading && (
        <ThemedText style={styles.subtitle}>⏳ AI is thinking...</ThemedText>
      )}
      {message !== "" && (
        <ThemedText style={styles.message}>⚠️ {message}</ThemedText>
      )}
      {result !== "" && (
        <>
          <ThemedText style={styles.subtitle}>Visual Explanation:</ThemedText>

          <ThemedText style={[styles.result, { fontSize }]}>
            {result
              .replace(/\*\*(.*?)\*\*/g, "$1")
              .replace(/###/g, "")
              .replace(/##/g, "")
              .replace(/#/g, "")
              .replace(/\*/g, "• ")}
          </ThemedText>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    paddingBottom: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 16,
    lineHeight: 36,
  },
  input: {
    width: "100%",
    height: 180,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: "#999",
    padding: 12,
    marginTop: 20,
    marginBottom: 20,
  },
  fontControls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 15,
  },

  label: {
    fontSize: 18,
    fontWeight: "bold",
    marginRight: 12,
  },

  smallButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 8,
    marginHorizontal: 6,
  },
  message: {
    marginTop: 20,
    color: "#B45309",
    fontWeight: "bold",
    textAlign: "center",
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  subtitle: {
    marginTop: 25,
    fontSize: 18,
    fontWeight: "bold",
  },

  result: {
    marginTop: 10,
    fontSize: 16,
    textAlign: "left",
    lineHeight: 24,
  },
});
