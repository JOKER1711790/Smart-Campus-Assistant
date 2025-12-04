# **App Name**: CampusWise

## Core Features:

- Data Ingestion & Structuring: Convert timetables, schedules, directories from PDFs/docs to structured data (JSON/CSV). Store data in PostgreSQL database.
- REST API: Develop Flask/FastAPI API endpoints for /timetable, /bus_schedule, /events, /faculty_directory to expose structured data.
- Embedding Generation: Create embeddings for campus documents and FAQs using sentence-transformers.
- Vector Storage: Store document embeddings in FAISS.
- AI Chatbot (RAG): Implement a Retrieval-Augmented Generation (RAG) pipeline: Query FAISS vector store -> retrieve relevant chunks -> LLM (GPT-3.5) returns answers. Use a 'tool' in the LLM to determine when information is helpful in the response.
- Chat UI: Build a React + TailwindCSS chat interface with input field, voice input, and quick action buttons (e.g., 'Events', 'Bus Timing').
- Campus Information Display: Present timetables, bus schedules, event listings and directory info in a clean format in the UI.

## Style Guidelines:

- Primary color: Deep blue (#3F51B5) for a professional and trustworthy feel, reflecting the campus environment.
- Background color: Light gray (#ECEFF1), a desaturated version of the primary color, providing a clean and neutral backdrop.
- Accent color: Muted violet (#9575CD) to highlight interactive elements and important information.
- Headline font: 'Space Grotesk' sans-serif, used for a techy feel; Body font: 'Inter' sans-serif for comfortable readability of body text. Note: currently only Google Fonts are supported.
- Use clear, simple icons from a library like FontAwesome to represent campus services.
- Employ a clean, card-based layout to present information in a structured manner.
- Use subtle animations for transitions and feedback to improve the user experience.