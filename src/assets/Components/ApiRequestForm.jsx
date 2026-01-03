import { useState } from "react";
import "./ApiRequestForm.css";

function ApiRequestForm({ onSubmit }) {
  const [method, setMethod] = useState("GET");
  const [url, setUrl] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!url.trim()) return;

    onSubmit({
      method,
      url,
      body
    });
  };

  return (
    <form className="request-bar" onSubmit={handleSubmit}>
      <select
        className="method-select"
        value={method}
        onChange={(e) => setMethod(e.target.value)}
      >
        <option>GET</option>
        <option>POST</option>
        <option>PUT</option>
        <option>DELETE</option>
      </select>

      <input
        className="url-input"
        type="text"
        placeholder="http://localhost:3001/users"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button className="send-btn" type="submit">
        Send
      </button>

      {(method === "POST" || method === "PUT") && (
        <textarea
          className="body-editor"
          placeholder='{"key":"value"}'
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
      )}
    </form>
  );
}

export default ApiRequestForm;
