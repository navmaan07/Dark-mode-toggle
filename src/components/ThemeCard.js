import React, { useState } from "react";
import "./ThemeCard.css";

function ThemeCard({ title }) {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`card ${darkMode ? "dark" : ""}`}>
      <h2>{title}</h2>
      <p>Toggle the theme using the button below.</p>

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </div>
  );
}

export default ThemeCard;