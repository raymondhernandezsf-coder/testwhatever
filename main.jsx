import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  return (
    <main className="page">
      <section className="card">
        <h1>Hello, Vercel!</h1>
        <p>
          This is a simple React website made with Vite. You can edit this page
          and deploy it on Vercel.
        </p>
        <a href="https://vercel.com" target="_blank" rel="noreferrer">
          Deploy with Vercel
        </a>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
