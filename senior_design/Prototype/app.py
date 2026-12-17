from flask import Flask, render_template, request, jsonify
from openrouter_client import agent_executor
import markdown
from langchain_core.messages import HumanMessage, AIMessage

app = Flask(__name__, 
            template_folder='chatbot', 
            static_folder='chatbot',
            static_url_path='')


@app.route('/api/data', methods=['POST'])
def handle_json_post():
    data = request.get_json(force=True)

    if data is None:
        return jsonify({"error": "Invalid JSON data"}), 400

    message = data[-1]['content']
    chat_history = []

    # Use data[:-1] to get all PREVIOUS messages
    for entry in data[:-1]:
        if entry["role"] == "user":
            chat_history.append(HumanMessage(content=entry["content"]))
        # Even if your dict says 'system', it's acting as the Assistant's reply here
        elif entry["role"] in ["assistant", "system"]:
            chat_history.append(AIMessage(content=entry["content"]))
    
    result = agent_executor.invoke({
        "input": message,
        "chat_history": chat_history
    })
    
    return jsonify({"status": "success", "msg": markdown.markdown(result["output"], tab_length=3)})


@app.route('/')
def index():
    return render_template('index.html')

if __name__ == '__main__':
    app.run(debug=False)