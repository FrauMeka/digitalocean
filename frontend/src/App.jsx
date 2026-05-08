import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");

  async function loadData() {
    const response = await fetch("/api/data");
    const data = await response.json();
    setItems(data);
  }

  async function addItem() {
    if (!name.trim()) return;

    await fetch("/api/data", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name })
    });

    setName("");
    loadData();
  }

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div style={{ fontFamily: "Arial", margin: "50px" }}>
      <h1>Student List</h1>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />

      <button onClick={addItem} style={{ marginLeft: "10px" }}>
        Add
      </button>

      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
