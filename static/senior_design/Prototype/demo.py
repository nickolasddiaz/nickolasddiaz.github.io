from constants import APP_THEME, APP_TITLE, SHARE_LINK
from search_UI import UI_Search
from chat_UI import UI_Chat
import gradio as gr


demo = gr.TabbedInterface(
    interface_list=[UI_Chat, UI_Search],
    tab_names = ["UI_Chat", "UI_Search"],
    title= APP_TITLE
)

if __name__ == "__main__":
    demo.launch(
            share=SHARE_LINK,
            theme=APP_THEME
            )