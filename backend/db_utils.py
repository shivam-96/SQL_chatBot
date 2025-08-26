import json
import os
from typing import List, Dict
from sqlalchemy import create_engine
from langchain_community.utilities import SQLDatabase
from langchain_openai import ChatOpenAI # <<< CHANGE 1: Import ChatOpenAI instead of OpenAI
from langchain_community.agent_toolkits import create_sql_agent
from dotenv import load_dotenv

from models import Connection

load_dotenv()

CONNECTIONS_FILE = "connections.json"
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

if not OPENAI_API_KEY:
    raise ValueError("OPENAI_API_KEY is not set in the .env file or environment variables.")

def get_all_connections() -> List[Dict]:
    """Reads all saved connections from the JSON file."""
    try:
        with open(CONNECTIONS_FILE, "r") as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        return []

def save_connection(connection: Connection) -> None:
    """Saves a new connection to the JSON file."""
    connections = get_all_connections()
    if any(c['name'] == connection.name for c in connections):
        raise ValueError("A connection with this name already exists.")
    connections.append(connection.dict())
    with open(CONNECTIONS_FILE, "w") as f:
        json.dump(connections, f, indent=4)

def get_connection_by_name(name: str) -> Connection:
    """Finds a specific connection by its name."""
    connections = get_all_connections()
    for conn_data in connections:
        if conn_data['name'] == name:
            return Connection(**conn_data)
    raise ValueError(f"Connection '{name}' not found.")

def create_db_agent(connection: Connection):
    """Creates a LangChain SQL agent for a given database connection."""
    uri = f"mysql+mysqlconnector://{connection.user}:{connection.password}@{connection.host}:{connection.port}/{connection.database}"
    db = SQLDatabase(create_engine(uri))
    
    # <<< CHANGE 2: Use ChatOpenAI, which is compatible with the "openai-tools" agent.
    llm = ChatOpenAI(temperature=0, openai_api_key=OPENAI_API_KEY, model_name="gpt-3.5-turbo")
    
    agent_executor = create_sql_agent(
        llm=llm,
        db=db,
        agent_type="openai-tools",
        verbose=True
    )
    return agent_executor, db