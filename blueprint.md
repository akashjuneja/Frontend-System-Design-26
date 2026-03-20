
# Frontend System Design Practice

## Overview

This application is designed to help users practice frontend system design questions. It presents a list of questions, and users can click on each question to navigate to a dedicated page for that question to practice.

## Features

*   **Question List:** A comprehensive list of frontend machine coding round questions, sorted by difficulty.
*   **Detailed Question View:** Each question has its own page where the user can focus on solving it.
*   **Routing:** The application uses `react-router-dom` for navigation between the question list and individual question pages.
*   **Styling:** The application is styled using MUI (Material-UI) for a clean and modern look.

## Project Structure

```
/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   │   ├── QuestionList.jsx
│   │   └── QuestionPage.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   └── questions.js
├── .gitignore
├── blueprint.md
├── index.html
├── package.json
└── vite.config.js
```

## Current Plan

1.  **Install Dependencies:** Install `react-router-dom` for routing and `@mui/material` for UI components.
2.  **Create Data Source:** Create a `questions.js` file to store the list of questions.
3.  **Set up Routing:** Configure routes in `App.jsx` for the main question list and individual question pages.
4.  **Build Question List Page:** Create a `QuestionList.jsx` component to display the questions grouped by difficulty.
5.  **Build Question Detail Page:** Create a `QuestionPage.jsx` component to display the details of a selected question.
6.  **Styling:** Apply a consistent and visually appealing theme using MUI.

