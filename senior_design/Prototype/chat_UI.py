import random
import gradio as gr
from constants import *
from openrouter_client import langchain_chat_to_gradio



def random_response(message, history):
    return random.choice(["Yes", "No"])

"""
    history would look like this for fn in gr.ChatInterface
    [
        {"role": "user", "content": [{"type": "text", "text": "What is the capital of France?"}]},
        {"role": "assistant", "content": [{"type": "text", "text": "Paris"}]}
    ]

    message would look like

    "And what is its largest city?"
"""


UI_Chat = gr.ChatInterface(
    fn=langchain_chat_to_gradio, 
    description=APP_DESCRIPTION,
    cache_examples=CACHE_EXAMPLES,
)


if __name__ == "__main__":
    UI_Chat.launch(
            share=SHARE_LINK,
            theme=APP_THEME
            )

