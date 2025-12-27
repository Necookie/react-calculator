# 🧮 React Calculator

A modern, functional calculator application built with **React** and **Vite**. This project demonstrates state management, event handling, and real-time UI updates in a React environment.

![Project Status](https://img.shields.io/badge/Status-Active-brightgreen)
![Tech Stack](https://img.shields.io/badge/Built%20With-React%20%7C%20Vite%20%7C%20CSS-blue)

## ✨ Features

* **Arithmetic Operations:** Addition, Subtraction, Multiplication, Division.
* **Real-time Calculation:** Uses string accumulation and safe evaluation logic.
* **Backspace Support:** Custom `←` button to delete the last digit (no more "Clear All" for small mistakes!).
* **Error Handling:** Prevents invalid operator sequences (e.g., `++` or `*/`).
* **Responsive Design:** Styled with CSS Grid for a clean, centered layout.
* **Custom Logic:** Handles `X` as `*` for better user readability.

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

* Node.js installed on your machine.

### Installation

1.  **Clone the repository** (or download the files):
    ```bash
    git clone [https://github.com/your-username/react-calculator.git](https://github.com/your-username/react-calculator.git)
    cd react-calculator
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open your browser:**
    Navigate to the link shown in the terminal (usually `http://localhost:5173`).

## 📂 Project Structure

```text
react-calculator/
├── public/              # Static assets (Favicon, etc.)
├── src/
│   ├── assets/          # Images and Logos
│   ├── App.jsx          # Main Calculator Logic (State & Handlers)
│   ├── App.css          # Styling (CSS Grid & Flexbox)
│   └── main.jsx         # React Entry Point
└── package.json         # Project Dependencies