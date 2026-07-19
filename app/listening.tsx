import { ThemedText } from "@/components/themed-text";
import { askAI } from "@/services/aiservices";
import * as Speech from "expo-speech";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";

function generateAudio(input: string, rate: number) {
  Speech.stop();

  Speech.speak(input, {
    rate: rate,
  });
}
export default function ListeningScreen() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speechRate, setSpeechRate] = useState(1.0);
  const [fontSize, setFontSize] = useState(16);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <ThemedText style={styles.title}>🎧 Listen & Learn</ThemedText>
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
            const simplifiedText = await askAI(
              `You are an AI assistant for students.

            Simplify the following text:
            - Use easy English.
            - Keep the meaning the same.
            - Use short sentences.
            - Use bullet points whenever possible.
            - Explain difficult words.
            - Maximum 300 words.
            - Use plain text only.
            - Do NOT use Markdown.
            - Do NOT use **bold**, # headings or ###.
            - Use bullets (•) instead.
            - Make it natural to listen to when spoken aloud

          Text:
          ${text}
          `,
            );
            setResult(simplifiedText);
            const speechText = simplifiedText
              .replace(/•/g, "")
              .replace(/-/g, "")
              .replace(/\*/g, "");

            generateAudio(speechText, speechRate);
            setIsPlaying(true);
          } catch (error) {
            console.error(error);
            setMessage(
              " Unable to connect to AI. Please check your internet connection and try again.",
            );
          } finally {
            setLoading(false);
          }
        }}
      >
        <ThemedText style={styles.buttonText}>Generate Audio</ThemedText>
      </Pressable>
      <ThemedText style={styles.subtitle}>Speech Speed</ThemedText>
      <View style={styles.speedRow}>
        <Pressable
          style={[styles.speedButton, { backgroundColor: "#7C3AED" }]}
          onPress={() => setSpeechRate(0.75)}
        >
          <ThemedText style={styles.buttonText}>🐢{"\n"}Slow</ThemedText>
        </Pressable>

        <Pressable
          style={[styles.speedButton, { backgroundColor: "#7C3AED" }]}
          onPress={() => setSpeechRate(1.0)}
        >
          <ThemedText style={styles.buttonText}>▶{"\n"}Normal</ThemedText>
        </Pressable>

        <Pressable
          style={[styles.speedButton, { backgroundColor: "#7C3AED" }]}
          onPress={() => setSpeechRate(1.25)}
        >
          <ThemedText style={styles.buttonText}>⚡{"\n"}Fast</ThemedText>
        </Pressable>
      </View>
      <Pressable
        style={[styles.button, { backgroundColor: "#DC2626" }]}
        onPress={() => {
          Speech.stop();
          setIsPlaying(false);
        }}
      >
        <ThemedText style={styles.buttonText}>⏹ Stop</ThemedText>
      </Pressable>
      {loading && (
        <ThemedText style={styles.subtitle}>⏳ AI is thinking...</ThemedText>
      )}
      {message !== "" && (
        <ThemedText style={styles.message}>⚠️ {message}</ThemedText>
      )}
      {isPlaying && (
        <ThemedText style={styles.subtitle}>🔊 Playing....</ThemedText>
      )}
      {result !== "" && (
        <>
          <ThemedText style={styles.subtitle}>AI Explanation:</ThemedText>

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
  speedRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  speedButton: {
    flex: 1,
    backgroundColor: "#2563EB",
    paddingVertical: 10,
    borderRadius: 10,
    minWidth: 95,
    alignItems: "center",
    marginHorizontal: 4,
  },

  button: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 15,
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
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
