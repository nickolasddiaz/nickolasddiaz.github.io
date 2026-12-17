# Medic ai search Demonstration

## running the program

- python install -r requirements.txt
- python insert_fake_data.py
this will create the datbase with it's schema and fill it with dummy data

- flask run
main demonstration with the frontend

- python demo.py
this will run both the chat and search interface

- python search_UI.py
this will run just the search interface

- python chat_UI.py
this will run just the chat interface

## Descriptions of every file

- .env: has the openrouter api key under "OPENROUTER_API_KEY", keep this secret
- schema.sql contains the schema of the db, stores all the table info
- physicians.sqlite: db file that store all the fake data
- constants.py: contains all the constants of the project such as app settings and list of possible values in the db
- db_connection.py: contains the conn and cursor of the db
- search_DB.py: has function search_physicians, which returns a filtered output for every item in the db such as addresses, languages and specialties. It is used as a tool for the AI and is directly called in the search_UI.py
- openrouter_client.py: exports an agent_executor used to query AI with it's tool
- search_UI.py: it is several textboxes, and dropdowns for each item
- chat_UI.py: user interface for the openrouter_client takes function langchain_chat_to_gradio as it's chat function
- demo.py: takes both demos from chat_UI, and search_UI then combines them in a tabbed interface
- app.py the flask app interface for the frontend
