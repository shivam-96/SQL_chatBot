import React from "react";

function DbFlowView({ dbFlowData, onBackToChat }) {
  return (
    <div className="db-flow-view">
      {/* 
        The "Back to Chat" button is now part of the component itself 
        for better user experience, although the main header is still visible.
        You can decide to keep it or remove it.
      */}
      <button onClick={onBackToChat} style={{ marginBottom: "20px" }}>
        &larr; Back to Chat
      </button>

      {dbFlowData.length === 0 ? (
        <p>No table information to display.</p>
      ) : (
        dbFlowData.map((table) => (
          <div key={table.table_name} className="table-schema">
            <h3>{table.table_name}</h3>
            <pre>{table.schema}</pre>
          </div>
        ))
      )}
    </div>
  );
}

export default DbFlowView;
