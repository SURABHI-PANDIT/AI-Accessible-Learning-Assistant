# AI Accessible Learning Assistant

## Overview

AI Accessible Learning Assistant is a React Native (Expo) application designed to make educational content more accessible for learners with different learning needs. The application uses AI to simplify complex text, explain visual content, and provide audio support, helping improve understanding while reducing cognitive load.

## Problem Statement

Many students, especially those with dyslexia, visual impairments, or low literacy levels, struggle to understand complex educational material. Traditional learning resources often present information in formats that are difficult to read or inaccessible. This creates barriers to learning and reduces educational inclusion.

## Solution

The AI Accessible Learning Assistant transforms educational content into multiple accessible formats. Users can choose a learning mode based on their needs, allowing them to better understand information through simplified text, audio narration, and AI-powered visual explanations.

## Features

- 📖 Read with AI – Simplifies complex educational text into easy-to-understand language.
- 🔊 Listen & Learn – Converts educational content into speech for auditory learning.
- 🖼️ Visual Learning – Generates AI explanations for images and visual content.
- ♿ Accessible user interface designed with simplicity and ease of navigation.

## AI Integration

The application uses AI to:

- Simplify educational text.
- Generate explanations for visual content.
- Improve accessibility through intelligent content processing.

## Tech Stack

- React Native
- Expo
- TypeScript
- Expo Router
- Groq API (Llama 3.3 70B Versatile)
- Expo Speech
- AsyncStorage

## Project Structure

- `app/` – Application screens
- `components/` – Reusable UI components
- `services/` – AI integration services
- `assets/` – Images and application assets

## Setup Instructions

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Start the Expo development server:

```bash
npx expo start
```

4. Scan the QR code using Expo Go or run the application on an Android emulator.

## Future Improvements

- PDF and PowerPoint content extraction
- Offline AI capabilities
- Multiple language support
- Personalized learning history
- Cloud synchronization

## License

This project was developed as part of an AI Hackathon 2026.
