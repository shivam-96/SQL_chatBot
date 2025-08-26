import React, { useState, useEffect, useRef } from "react";

function ChatWindow({ selectedConnection, apiUrl }) {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: {
        human_response:
          "Hello! I'm ready to help you query the database. What would you like to know?",
        sql_query: "N/A",
      },
      isSqlVisible: false, // Add visibility state
    },
  ]);
  const [userInput, setUserInput] = useState("");
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    setMessages([
      {
        sender: "bot",
        text: {
          human_response:
            "Hello! I'm ready to help you query the database. What would you like to know?",
          sql_query: "N/A",
        },
        isSqlVisible: false,
      },
    ]);
  }, [selectedConnection]);

  // --- NEW FUNCTION to handle toggling visibility ---
  const toggleSqlVisibility = (index) => {
    setMessages((currentMessages) =>
      currentMessages.map((msg, i) =>
        i === index ? { ...msg, isSqlVisible: !msg.isSqlVisible } : msg
      )
    );
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!userInput.trim() || !selectedConnection) {
      alert("Please select a database connection first.");
      return;
    }

    const newUserMessage = { sender: "user", text: userInput };
    setMessages((prev) => [...prev, newUserMessage]);
    setUserInput("");

    try {
      const response = await fetch(`${apiUrl}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          connection_name: selectedConnection.name,
          message: userInput,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "An error occurred.");
      }

      const data = await response.json();
      const botMessage = {
        sender: "bot",
        text: {
          human_response: data.human_response,
          sql_query: data.sql_query,
        },
        isSqlVisible: false, // SQL is hidden by default
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage = {
        sender: "bot",
        text: {
          human_response: `Error: ${error.message}`,
          sql_query: "Failed to process request.",
        },
        isSqlVisible: false,
      };
      setMessages((prev) => [...prev, errorMessage]);
    }
  };

  // A helper constant to check if a query is valid to be shown
  const isValidQuery = (query) =>
    query && query !== "N/A" && query !== "Could not extract query.";

  return (
    <>
      <div className="chat-window">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            <div className="message-bubble">
              {msg.sender === "user" ? (
                msg.text
              ) : (
                <div className="bot-response">
                  <p>{msg.text.human_response}</p>

                  {/* --- MODIFIED LOGIC for the toggle and query display --- */}
                  {isValidQuery(msg.text.sql_query) && (
                    <>
                      <button
                        onClick={() => toggleSqlVisibility(index)}
                        className="sql-toggle-btn"
                      >
                        {msg.isSqlVisible ? "Hide SQL" : "Show Generated SQL"}
                      </button>

                      {msg.isSqlVisible && (
                        <div className="sql-query">
                          <pre>
                            <code>{msg.text.sql_query}</code>
                          </pre>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      <form className="chat-input-area" onSubmit={handleSendMessage}>
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder={
            selectedConnection
              ? "Ask a question about your data..."
              : "Select a connection to start chatting"
          }
          disabled={!selectedConnection}
        />
        <button type="submit" disabled={!selectedConnection}>
          Send
        </button>
      </form>
    </>
  );
}

export default ChatWindow;
