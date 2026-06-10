# Form Storage Lab

## Overview

This project demonstrates how to create and use a custom React hook to persist form data using the browser's local storage. User input remains available even after the page is refreshed, improving the user experience without requiring a backend database.

## Features

- Custom `useLocalStorage` hook
- Persistent form data using browser local storage
- Controlled React form inputs
- Data retained after page refresh
- Dynamic welcome message based on user input

## Technologies Used

- React
- JavaScript (ES6+)
- React Hooks (`useState`, `useEffect`)
- Browser Local Storage
- Vite

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
```

2. Navigate to the project directory:

```bash
cd <project-folder>
```

3. Install dependencies:

```bash
npm install
```

## Running the Application

Start the development server:

```bash
npm run dev
```

Open the application in your browser using the URL provided in the terminal.

## Running Tests

Execute the test suite:

```bash
npm run test
```

## How It Works

The application uses a custom hook called `useLocalStorage` to manage state and synchronize it with the browser's local storage.

When a user enters:

- A name
- A service number

The values are:

1. Stored in React state.
2. Saved to local storage whenever they change.
3. Loaded from local storage when the component is rendered again.

This allows form data to persist across browser refreshes.

## Project Structure

```text
src/
├── components/
│   └── Form.jsx
├── hooks/
│   └── useLocalStorage.jsx
└── App.jsx
```

## Screenshot

![Application Screenshot](./screenshots/screenshot.png)

## Learning Objectives

- Create reusable custom React hooks
- Manage component state with hooks
- Persist data using browser local storage
- Build controlled form components
- Synchronize state with external storage using `useEffect`

## Author

Matthew Swanberg

## License

This project was created for Optimism and Reusability - Form Storage (course 5 mod 5)