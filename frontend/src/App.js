import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [ideas, setIdeas] = useState([]);
  const [idea, setIdea] = useState("");
  const [error, setError] = useState("");

  const fetchIdeas = () => {
    fetch("http://localhost:5000/items")
      .then((res) => res.json())
      .then((data) => setIdeas(data))
      .catch((err) => console.error("Ошибка загрузки данных", err));
  };

  useEffect(() => {
    fetchIdeas();
  }, []);

  const addIdea = () => {
    if (!idea.trim()) {
      setError("Название не может быть пустым!");
      return;
    }

    fetch("http://localhost:5000/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: idea }),
    })
      .then(() => {
        setIdea("");
        setError("");
        fetchIdeas();
      })
      .catch((err) => console.error("Ошибка добавления", err));
  };

  const deleteIdea = (name) => {
    fetch("http://localhost:5000/items", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    })
      .then(() => fetchIdeas())
      .catch((err) => console.error("Ошибка удаления", err));
  };

  return (
    <div className="container">
      <h1>Идеи для проектов</h1>
      {error && <p className="error">{error}</p>}
      <div className="input-container">
        <input
          type="text"
          placeholder="Новая идея..."
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
        />
        <button onClick={addIdea}>Добавить</button>
      </div>
      <ul className="idea-list">
        {ideas.map((item, index) => (
          <li key={index} className="idea-item">
            {item.name}
            <button className="delete-btn" onClick={() => deleteIdea(item.name)}>
              ✖
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;