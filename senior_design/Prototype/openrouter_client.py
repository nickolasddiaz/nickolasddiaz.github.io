from enum import Enum
import os
from typing import List

from dotenv import load_dotenv
from langchain_openai import ChatOpenAI
from langchain_core.tools import tool
from langchain_core.prompts import ChatPromptTemplate
from pydantic import BaseModel, Field


from langchain_classic.agents import AgentExecutor, create_openai_tools_agent

from constants import FAKE_SPECIALTIES
from search_DB import search_physicians



Open_Router_URL = "https://openrouter.ai/api/v1"



class PhysicianSearchInput(BaseModel):
    specialty: List[str] = Field(
        description=f"One or more specialties to search for. Valid options are: {FAKE_SPECIALTIES}"
    )

@tool(args_schema=PhysicianSearchInput)
def search_physicians_DB(specialty: List[str]) -> str:
    """
    Query the physician database to find doctors for a patient based on their specialty.
    Use this tool when you need to find a doctor with a specific specialization.
    """

    return search_physicians(specialty = specialty)


class MODELS(Enum):
    CLAUDE_4_5 = "claude-sonnet-4.5"
    GEMINI_3_FLASH = "gemini-3-flash-preview"
    GEMINI_2_5_FLASH = "gemini-2.5-flash"
    Grok_Code_Fast = "grok-code-fast-1"
    Grok_4_1 = "grok-4.1-fast"
    DeepSeek_V3 = "deepseek-v3.2"
    GPT_4o_mini = "gpt-4o-mini"
    GPT_5_2 = "gpt-5.2"
    GPT_OSS = "gpt-oss-120b"

    TEXT_EMBEDDING_SMALL = "text-embedding-3-small"
    TEXT_EMBEDDING_LARGE = "text-embedding-3-large"
    TEXT_EMBEDDING_LLAMA = "hermes-2-pro-llama-3-8b-embeddings"

    def __str__(self):
        return self.value

    def __repr__(self):
        return self.value
    

load_dotenv()
_api_key = os.environ.get("OPENROUTER_API_KEY")

if not _api_key:
    raise ValueError("OpenRouter API key not found. Please set OPENROUTER_API_KEY in your .env file.")

llm = ChatOpenAI( api_key=_api_key, model=MODELS.GPT_4o_mini.value, base_url=Open_Router_URL)


tools = [search_physicians_DB]

llm_with_tools = llm.bind_tools(tools)

prompt = ChatPromptTemplate.from_messages(
    [
        ("system", "You are an assistant that is suppost to help patients find the right physician."
        "           This is a deminstration, and you will be working with fake data but help like it's the real deal."),
        ("placeholder", "{chat_history}"),
        ("human", "{input}"),
        ("placeholder", "{agent_scratchpad}"),
    ]
)

agent = create_openai_tools_agent(llm_with_tools, tools, prompt)
agent_executor = AgentExecutor(agent=agent, tools=tools, verbose=True)


def langchain_chat_to_gradio(message: str, history: list) -> str:
    chat_history_formatted = []
    
    for msg in history:
        role = msg['role']
        content_data = msg['content']
        
        text_content = ""
        
        if isinstance(content_data, list):
            for item in content_data:
                if item.get('type') == 'text':
                    text_content += item.get('text', "")
        elif isinstance(content_data, str):
            text_content = content_data
            
        chat_history_formatted.append({"role": role, "content": text_content})
    
    
    result = agent_executor.invoke({
        "input": message, 
        "chat_history": chat_history_formatted
    })
    
    return result["output"]


if __name__ == "__main__":
    result = agent_executor.invoke({"input": "This is a demonstration please use your tool to search the db for Anesthesiology and give me the results: 'system status normal'"})
    print(result['output'])