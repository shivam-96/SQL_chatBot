import React, { useState, useEffect, useCallback } from "react"; // useCallback is new
import ConnectionsList from "./components/ConnectionsList";
import ChatWindow from "./components/ChatWindow";
import DbFlowView from "./components/DbFlowView";
import AddConnectionModal from "./components/AddConnectionModal"; // Import the new component
import "./App.css";

const API_URL = "http://localhost:8000";

function App() {
  const [connections, setConnections] = useState([]);
  const [selectedConnection, setSelectedConnection] = useState(null);
  const [view, setView] = useState("chat");
  const [dbFlowData, setDbFlowData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false); // New state for modal visibility

  // Wrap fetchConnections in useCallback so it doesn't get recreated on every render
  const fetchConnections = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/api/connections`);
      const data = await response.json();
      setConnections(data);
    } catch (error) {
      console.error("Failed to fetch connections:", error);
    }
  }, []);

  // Fetch connections on initial load
  useEffect(() => {
    fetchConnections();
  }, [fetchConnections]);

  const handleShowDbFlow = async () => {
    if (!selectedConnection) {
      alert("Please select a connection first.");
      return;
    }
    setView("db_flow");
    try {
      const response = await fetch(
        `${API_URL}/api/db-flow/${selectedConnection.name}`
      );
      if (response.ok) {
        setDbFlowData(await response.json());
      } else {
        console.error("Failed to fetch DB flow:", await response.text());
      }
    } catch (error) {
      console.error("Error fetching DB flow:", error);
    }
  };

  const handleShowChat = () => {
    setView("chat");
  };

  // New function to handle saving the connection
  const handleSaveConnection = async (connectionDetails) => {
    try {
      const response = await fetch(`${API_URL}/api/connections`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(connectionDetails),
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to save connection");
      }
      setIsModalOpen(false); // Close modal on success
      fetchConnections(); // Re-fetch the list to show the new one
    } catch (error) {
      console.error("Save connection error:", error);
      alert(`Error: ${error.message}`);
    }
  };

  return (
    <>
      {" "}
      {/* Use Fragment to allow modal to sit alongside app-container */}
      <AddConnectionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveConnection}
      />
      <div className="app-container">
        <div className="connections-panel">
          <h2>Connections</h2>
          <ConnectionsList
            connections={connections}
            selectedConnection={selectedConnection}
            onSelectConnection={setSelectedConnection}
          />
          {/* New button to open the modal */}
          <button
            className="add-connection-btn"
            onClick={() => setIsModalOpen(true)}
          >
            + New Connection
          </button>
        </div>
        <div className="chat-panel">
          <div className="chat-header">
            <h2>
              {selectedConnection
                ? `Chat with: ${selectedConnection.name}`
                : "Select a Connection"}
            </h2>
            <div className="header-buttons">
              <button onClick={handleShowChat} style={{ marginRight: "10px" }}>
                Chat
              </button>
              <button onClick={handleShowDbFlow}>DB Flow</button>
            </div>
          </div>

          {view === "chat" && (
            <ChatWindow
              selectedConnection={selectedConnection}
              apiUrl={API_URL}
            />
          )}

          {view === "db_flow" && (
            <DbFlowView dbFlowData={dbFlowData} onBackToChat={handleShowChat} />
          )}
        </div>
      </div>
    </>
  );
}

export default App;
