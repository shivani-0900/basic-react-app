import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://127.0.0.1:8000";

function App() {
  const [notes, setNotes] = useState([]);
  const [content, setContent] = useState("");

  const fetchNotes = async () => {
    const res = await axios.get(`${API_URL}/notes`);
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async () => {
    if (!content.trim()) return;
    await axios.post(`${API_URL}/notes`, { content });
    setContent("");
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await axios.delete(`${API_URL}/notes/${id}`);
    fetchNotes();
  };

  return (
    <div className="container">
      <div className="notes-card">
        <h1>📝 My Notes</h1>
        <div className="controls">
          <input
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Type your note here..."
          />
          <button className="add-btn" onClick={addNote}>
            Add
          </button>
        </div>
        <ul className="list">
          {notes.map((n) => (
            <li key={n.id} className="item">
              <span>{n.content}</span>
              <button className="delete-btn" onClick={() => deleteNote(n.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
