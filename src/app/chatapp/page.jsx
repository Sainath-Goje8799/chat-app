"use client";

import { useState } from "react";
import { askGemini } from "./actions";

export default function Home() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const handleSubmit = async () => {
    setLoading(true);

    const answer = await askGemini(input, history);

    setResponse(answer);

    setHistory(prev =>
      prev.concat({ question: input, answer: answer })
    );

    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>💬 AI Assistant</h2>

        {/* Chat history */}
        <div style={styles.chatBox}>
          {history.map((item, i) => (
            <div key={i} style={styles.chatItem}>
              <div style={styles.userMsg}>
                <b>You:</b> {item.question}
              </div>
              <div style={styles.aiMsg}>
                <b>AI:</b> {item.answer}
              </div>
            </div>
          ))}

          {loading && (
            <div style={styles.aiMsg}>AI is thinking...</div>
          )}
        </div>

        {/* Input section */}
<div style={styles.inputRow}>
  <div style={styles.inputWrapper}>
    <textarea
  value={input}
  onChange={(e) => {
    setInput(e.target.value);

    // auto-grow
    e.target.style.height = "auto";
    e.target.style.height = `${e.target.scrollHeight}px`;
  }}
  placeholder="Ask AI..."
  style={styles.textarea}
  rows={1}
  onKeyDown={(e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (input.trim() && !loading) {
        handleSubmit();
      }
    }
  }}
/>


    {input && (
      <button
        onClick={() => setInput("")}
        style={styles.clearBtn}
        title="Clear text"
      >
        ✕
      </button>
    )}
  </div>

  <button
    onClick={handleSubmit}
    disabled={loading}
    style={styles.button}
  >
    {loading ? "Thinking..." : "Send"}
  </button>
</div>


        {/* Latest response */}
        {response && (
          <div style={styles.latest}>
            <b>Latest reply:</b>
            <p>{response}</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- STYLES (UI ONLY) ---------- */

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },
  card: {
    background: "#fff",
    width: "100%",
    maxWidth: "700px",
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
    display: "flex",
    flexDirection: "column",
  },
  title: {
    textAlign: "center",
    marginBottom: "16px",
  },
  chatBox: {
    flex: 1,
    overflowY: "auto",
    border: "1px solid #eee",
    borderRadius: "12px",
    padding: "12px",
    marginBottom: "16px",
    background: "#fafafa",
  },
  chatItem: {
    marginBottom: "12px",
  },
  userMsg: {
    background: "#e0e7ff",
    padding: "10px",
    borderRadius: "10px",
    marginBottom: "6px",
  },
  aiMsg: {
    background: "#f1f5f9",
    padding: "10px",
    borderRadius: "10px",
  },
  inputRow: {
    display: "flex",
    gap: "10px",
  },
  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    fontSize: "16px",
    outline: "none",
  },
  button: {
    padding: "12px 20px",
    borderRadius: "10px",
    border: "none",
    background: "#667eea",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
  },
  latest: {
    marginTop: "16px",
    padding: "12px",
    borderRadius: "10px",
    background: "#f8fafc",
  },

  inputWrapper: {
  position: "relative",
  flex: 1,
},

clearBtn: {
  position: "absolute",
  right: "10px",
  top: "50%",
  transform: "translateY(-50%)",
  background: "transparent",
  border: "none",
  fontSize: "18px",
  cursor: "pointer",
  color: "#666",
},

};
