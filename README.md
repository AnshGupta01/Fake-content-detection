<p align="center">
  <img src="public/zen-forensics-logo.svg" width="120" style="border-radius: 24px;" />
</p>

<h1 align="center">Zen-forensics</h1>

<p align="center">
  <strong>CS69202: Design Lab 2026</strong> • IIT Kharagpur
</p>

<p align="center">
  <em>Authored by Ansh Gupta</em>
</p>

<p align="center">
  A client-side React application for advanced forensic analysis of digital media, powered by Google Gemini.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/AI%20Engine-Gemini%203.1-4285F4?logo=google&logoColor=white" alt="Gemini 3.1" />
  <img src="https://img.shields.io/badge/Privacy-100%25%20Client--Side-10B981" alt="Client-Side" />
</p>

<img width="2414" height="1436" alt="Screenshot 2026-04-29 at 1 38 23 PM" src="https://github.com/user-attachments/assets/b42a6234-339c-447d-abf5-979be9909806" />

---

## Overview

**Zen-forensics** is a powerful tool for detecting AI-generated images, deepfakes, and manipulated media. It provides a transparent, forensic-grade breakdown of image authenticity by analyzing images across six critical dimensions, delivering an easy-to-understand overall score with detailed explanations.

Built as a **pure client-side** application, it ensures complete user privacy with zero data retention. This project serves as a foundational component for more advanced systems, including browser extensions and messaging platform integrations, to combat the spread of misinformation. (Future work)

## Key Features

- **Multimodal Forensic Analysis**: Performs deep visual and semantic analysis using Google Gemini 3.1.
- **Six-Dimensional Breakdown**: Detailed scoring and explanations for:
  - Facial Integrity
  - Lighting Coherence
  - Texture Authenticity
  - Background Consistency
  - Compression Artifacts
  - Semantic Coherence
- **Interactive UI**: Features an animated authenticity score ring and an expandable forensic report.
- **Privacy-First**: 100% client-side processing. Images are never stored on any server.
- **Modern Design**: A sleek, dark-themed UI with glassmorphism and neon accents.

## Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Google Gemini API Key**: Get one from [Google AI Studio](https://aistudio.google.com/).

## Local Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/zen-forensics.git
    cd zen-forensics
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure environment variables:**
    Create a `.env` file in the root directory and add your Gemini API key:
    ```env
    VITE_GEMINI_API_KEY=your_actual_api_key_here
    ```

4.  **Start the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

## Usage

1.  **Upload an Image**: Drag and drop an image (JPG, PNG, WebP) or click to select a file.
2.  **Await Analysis**: The analysis will start automatically.
3.  **Review Score**: An animated score ring displays the overall authenticity score.
4.  **Explore Details**: Expand the cards for a dimensional breakdown.
5.  **Get Recommendations**: Review the AI-generated summary and recommended actions.

---

This project is licensed under the MIT License.

---

## Future Scope

This project serves as a proof-of-concept for a more comprehensive fake content detection system. Future iterations could include:

*   **Browser Extension**: A browser extension that can analyze images and videos on any webpage in real-time.
*   **WhatsApp Message Checker**: A WhatsApp bot that can analyze media sent in chats.
*   **Multi-Model Analysis**: Integration of multiple AI model families to improve detection accuracy and robustness.
*   **Video Analysis**: Support for video analysis to detect deepfakes and other forms of video manipulation.
