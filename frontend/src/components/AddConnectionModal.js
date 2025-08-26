import React, { useState } from "react";

// This is the CSS for the modal, which we will add to App.css later
const modalStyles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  content: {
    backgroundColor: "#fff",
    padding: "20px 30px",
    borderRadius: "8px",
    width: "400px",
    color: "#0d1b2a",
  },
};

function AddConnectionModal({ isOpen, onClose, onSave }) {
  const [connectionDetails, setConnectionDetails] = useState({
    name: "",
    host: "127.0.0.1",
    port: 3306,
    user: "",
    password: "",
    database: "",
  });

  if (!isOpen) {
    return null;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setConnectionDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple validation
    if (
      !connectionDetails.name ||
      !connectionDetails.host ||
      !connectionDetails.user ||
      !connectionDetails.database
    ) {
      alert("Please fill in all required fields.");
      return;
    }
    onSave(connectionDetails);
  };

  return (
    <div style={modalStyles.overlay} onClick={onClose}>
      <div style={modalStyles.content} onClick={(e) => e.stopPropagation()}>
        <h2>New MySQL Connection</h2>
        <form onSubmit={handleSubmit} className="connection-form">
          <input
            name="name"
            value={connectionDetails.name}
            onChange={handleChange}
            placeholder="Connection Name (e.g., 'Local Dev')"
          />
          <input
            name="host"
            value={connectionDetails.host}
            onChange={handleChange}
            placeholder="Host"
          />
          <input
            name="port"
            type="number"
            value={connectionDetails.port}
            onChange={handleChange}
            placeholder="Port"
          />
          <input
            name="user"
            value={connectionDetails.user}
            onChange={handleChange}
            placeholder="Username"
          />
          <input
            name="password"
            type="password"
            value={connectionDetails.password}
            onChange={handleChange}
            placeholder="Password"
          />
          <input
            name="database"
            value={connectionDetails.database}
            onChange={handleChange}
            placeholder="Database Name"
          />
          <div className="form-buttons">
            <button type="button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddConnectionModal;
