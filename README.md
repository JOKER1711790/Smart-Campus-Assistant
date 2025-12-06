# CampusWise: Your Intelligent Campus Assistant

Welcome to CampusWise, a modern, AI-powered information portal designed to streamline access to essential campus services and information. This project integrates a sophisticated AI chatbot with a clean, card-based user interface to provide students and faculty with immediate access to schedules, events, and directories.

## Our Approach: From Blueprint to Reality

This project was developed to modernize the university's digital infrastructure, moving from static information sources to a dynamic, interactive platform. Our primary challenge was to implement a new, visually engaging card-based layout for campus events and faculty information. The initial build suffered from a critical data mismatch, where the frontend components were not receiving the correct data, causing a broken user experience.

Our systematic approach to resolving this involved:

1.  **Data Archeology & Correction**: We began by investigating the application's data sources. We discovered that the `events.json` and `faculty.json` files were using numerical IDs instead of the full image URLs required by the new UI components. We located a manifest file (`placeholder-images.json`) that mapped these IDs to their corresponding image URLs. We then programmatically updated the data files, ensuring data integrity and a repeatable correction process.

2.  **Environment & Build Debugging**: With the data corrected, we addressed application startup failures. By carefully analyzing the terminal logs, we diagnosed and resolved two key issues:
    *   **Port Conflict**: An `EADDRINUSE` error was resolved by modifying the `package.json` to use a different port (9003), preventing conflicts with other local services.
    *   **Configuration Errors**: A `Next.js` configuration warning was addressed by removing an invalid `serverActions` key from `next.config.ts`, ensuring a clean and stable build.

This methodical, engineering-driven approach allowed us to successfully resolve all underlying issues and deliver a fully functional and visually appealing application.

## Tech Stack

This project leverages a modern, full-stack technology solution:

*   **Frontend**: Next.js (React), TailwindCSS
*   **Backend & AI**: Genkit (a Google framework for building AI-powered applications), Google Gemini
*   **Styling & Components**: Shadcn UI, Radix UI
*   **Deployment**: Firebase Hosting (Classic)

## Features Implemented

*   **AI Chatbot**: An intelligent chatbot powered by Google Gemini, capable of answering user queries about campus life.
*   **Card-Based UI**: A modern, intuitive interface that displays campus events and faculty information in a clean, card-based layout.
*   **Dynamic Data Display**: The application now correctly displays images for events and faculty members, sourced from a remote CDN.
*   **Responsive Design**: The UI is designed to be responsive and accessible across a variety of devices.

## How to Run This Project

To run this project locally, follow these steps:

1.  **Clone the Repository**:

    ```bash
    git clone <repository-url>
    cd <repository-folder>
    ```

2.  **Install Dependencies**:

    ```bash
    npm install
    ```

3.  **Run the Development Server**:

    ```bash
    npm run dev
    ```

    The application will be available at `http://localhost:9003`.

## Future Implementations

This project has a strong foundation for future expansion. Potential future features include:

*   **Real-time Database Integration**: Connecting the application to a real-time database (e.g., Firebase Firestore, PostgreSQL) to manage and update campus data dynamically.
*   **User Authentication**: Implementing user accounts to provide personalized information, such as individual student timetables or saved event lists.
*   **Expanded AI Capabilities**: Enhancing the chatbot to handle more complex queries, such as booking appointments with faculty or registering for campus events.
*   **CI/CD Pipeline**: Setting up a continuous integration and deployment pipeline to automate testing and deployment.
