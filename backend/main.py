from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List

from models import Connection, ChatMessage, ChatResponse, TableInfo
import db_utils

app = FastAPI()

# CORS Middleware to allow requests from our React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # The default port for React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "SQL-Chatbot API is running"}

@app.get("/api/connections", response_model=List[Connection])
def get_connections():
    """Endpoint to get all saved database connections."""
    return db_utils.get_all_connections()

@app.post("/api/connections")
def add_connection(connection: Connection):
    """Endpoint to save a new database connection."""
    try:
        db_utils.save_connection(connection)
        return {"message": "Connection added successfully"}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"An unexpected error occurred: {e}")

@app.post("/api/chat", response_model=ChatResponse)
async def chat_with_db(chat_message: ChatMessage):
    """Endpoint to handle chat messages and return SQL + human response."""
    try:
        connection = db_utils.get_connection_by_name(chat_message.connection_name)
        agent_executor, _ = db_utils.create_db_agent(connection)
        
        # Invoke the agent with the user's message
        result = agent_executor.invoke({"input": chat_message.message})
        
        # --- NEW, MORE ROBUST SQL EXTRACTION LOGIC ---
        generated_query = "Could not extract query."
        # Check if the 'intermediate_steps' key exists and has content
        if 'intermediate_steps' in result and result['intermediate_steps']:
            # The steps are a list of tuples, we iterate through them
            for step in result['intermediate_steps']:
                # The first item in the tuple is the agent's action
                action = step[0]
                # The action for a SQL tool call has a 'tool_input' dictionary
                if isinstance(action.tool_input, dict) and 'query' in action.tool_input:
                    # We found the query!
                    generated_query = action.tool_input['query']
                    # We can break here since we typically want the first (or last) query
                    break
        
        return ChatResponse(
            sql_query=generated_query,
            human_response=result.get('output', 'No response generated.')
        )

    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"An error occurred while processing your request: {e}")

@app.get("/api/db-flow/{connection_name}", response_model=List[TableInfo])
def get_db_flow(connection_name: str):
    """Endpoint to get the schema for all tables in a database."""
    try:
        connection = db_utils.get_connection_by_name(connection_name)
        _, db = db_utils.create_db_agent(connection)
        
        table_names = db.get_table_names()
        flow_data = []
        for table in table_names:
            schema = db.get_table_info([table])
            flow_data.append(TableInfo(table_name=table, schema=schema))
            
        return flow_data
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"An error occurred: {e}")