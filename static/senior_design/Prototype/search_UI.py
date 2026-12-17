import gradio as gr
from constants import *
from search_DB import search_physicians

# list of options for the UI 
# the "All" represents lists where only one option is allowed
languages: list[str] = ["All"] + FAKE_LANGUAGES
degrees: list[str] = ["All"] + FAKE_DEGREES
genders: list[str] = ["All"] + FAKE_GENDER
specialties: list[str] = FAKE_SPECIALTIES
  

# creating the UI
with gr.Blocks(title = APP_TITLE) as UI_Search:
    gr.Markdown(f"# {APP_DESCRIPTION}")

    # int slider to limit the amount of results
    amount_of_results = gr.Slider(label="Amount of Results", minimum=1, maximum=100, step=1, value=10)
        
    with gr.Row(): # splits the UI verticly 
        with gr.Column(): # left side of the UI
            full_name_input = gr.Textbox(
                label="Full Name",
                placeholder="Enter physician name (partial match)",
                value=""
            )
            degree_input = gr.Dropdown(
                choices=degrees,
                label="Degree",
                value="All"
            )
            gender_input = gr.Dropdown(
                choices=genders,
                label="Gender",
                value="All"
            )
            
        with gr.Column(): # right side of the UI
            language_input = gr.Dropdown(
                choices=languages,
                label="Language",
                value="All"
            )
            specialty_input = gr.Dropdown(
                choices=specialties,
                label="Specialty",
                multiselect=True
            )
            address_input = gr.Textbox(
                label="Address",
                placeholder="Enter address (partial match)",
                value=""
            )

        
    search_button = gr.Button("Search", variant="primary")
        
    output = gr.Markdown(label="Results")
        
    search_button.click(
        fn=search_physicians,
        inputs=[
            amount_of_results,
            full_name_input,
            degree_input,
            gender_input,
            address_input,
            language_input,
            specialty_input
        ],
        outputs=output
    )

if __name__ == "__main__":
    UI_Search.launch(
        share=SHARE_LINK,
        theme=APP_THEME
        )