import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  const [reply, setReply] = useState("Запрашиваем ответ…");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const request = new AbortController();
    fetch("./api/greeting", { signal: request.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((data) => setReply(data.message))
      .catch((error) => {
        if (error.name === "AbortError") return;
        setFailed(true);
        setReply(`API недоступен (${error.message}).`);
      });
    return () => request.abort();
  }, []);

  return <main>
    <h1>Привет от React!</h1>
    <section aria-labelledby="api-heading">
      <h2 id="api-heading">Ответ сервера</h2>
      <p className={failed ? "error" : ""} role="status">{reply}</p>
    </section>
  </main>;
}

createRoot(document.getElementById("root")).render(<App />);
