import React from "react";

function ConnectionsList({
  connections,
  selectedConnection,
  onSelectConnection,
}) {
  return (
    <ul className="connections-list">
      {connections.length === 0 ? (
        <p>No connections saved yet.</p>
      ) : (
        connections.map((conn) => (
          <li
            key={conn.name}
            className={selectedConnection?.name === conn.name ? "selected" : ""}
            onClick={() => onSelectConnection(conn)}
          >
            {conn.name}
          </li>
        ))
      )}
    </ul>
  );
}

export default ConnectionsList;
