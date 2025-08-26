from pydantic import BaseModel
from typing import Optional, List

class Connection(BaseModel):
    name: str
    host: str
    port: int
    user: str
    password: str
    database: str

class ChatMessage(BaseModel):
    connection_name: str
    message: str

class ChatResponse(BaseModel):
    sql_query: str
    human_response: str

class TableInfo(BaseModel):
    table_name: str
    schema: str