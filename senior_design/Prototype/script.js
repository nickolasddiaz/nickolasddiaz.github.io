const api_endpoint = "http://127.0.0.1:5000/api/data"


let form_sending = false;

// Theme toggle (default: light; aria-checked=true means DARK)
const root = document.documentElement;
const themeSwitch = document.getElementById("themeSwitch");
const themeLabel = document.getElementById("themeLabel");

function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    themeSwitch.setAttribute("aria-checked", String(isDark));
    themeLabel.textContent = isDark ? "Dark" : "Light";
    localStorage.setItem("theme", theme);
}

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light" || savedTheme === "dark") applyTheme(savedTheme);
else applyTheme("light");

themeSwitch.addEventListener("click", () => {
    const current = root.getAttribute("data-theme");
    applyTheme(current === "light" ? "dark" : "light");
});

// Composer behavior
const textarea = document.getElementById("message");
const sendBtn = document.getElementById("sendBtn");
const charCount = document.getElementById("charCount");
const form = document.getElementById("chatForm");

function autoResize() {
    textarea.style.height = "0px";
    textarea.style.height = Math.min(textarea.scrollHeight, 200) + "px";
}

function updateUI() {
    sendBtn.disabled = textarea.value.trim().length === 0 || form_sending;
    charCount.textContent = String(textarea.value.length);
    autoResize();
}

textarea.addEventListener("input", updateUI);

textarea.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        if (!sendBtn.disabled) form.requestSubmit();
    }
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = textarea.value.trim();
    if (!msg) return;
    add_user_message(msg)
    textarea.value = "";
    updateUI();
    textarea.focus();
    if (is_chatbot_hidden){
            hide_ui();
    }
    sendData();
});

document.getElementById("chips").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    textarea.value = chip.textContent;
    updateUI();
    textarea.focus();
});

updateUI();
let is_chatbot_hidden = true;
const chatbox = document.getElementById('chatbox')


function hide_ui(){
    const elements = document.querySelectorAll('.disappear');

    elements.forEach(el => {
        el.classList.add('hidden');
    });
    chatbox.classList.remove('hidden');
}


let messages = [];

async function add_user_message(msg){
    messages.push({
        'role':'user',
        'content': msg
    })
    const newListItem = document.createElement("li");
    newListItem.textContent = msg;
    newListItem.classList.add('user_bubble');
    chatbox.appendChild(newListItem);
}

async function add_system_message(msg, errored=false){
    if (!errored){
        messages.push({
            'role':'system',
            'content': msg
        })
    }

    const newListItem = document.createElement("li");
    newListItem.innerHTML = msg;
    newListItem.classList.add('system_bubble');
    if (errored){
        newListItem.classList.add('error_bubble');
    }
    chatbox.appendChild(newListItem);
}


async function sendData() {
    form_sending = true;
    updateUI();
    try {
        const response = await fetch(api_endpoint, {
            method: "POST",
            body: JSON.stringify(messages)
        });

        if (response.ok) {
            const result = await response.json();
            const message = result['msg'];
            add_system_message(message);

            form.reset();
        } else {
            add_system_message(`Submission failed: ${response.statusText}`, true)
            console.error("Submission failed:", response.statusText);
        }
    } catch (error) {
        add_system_message(`Error: ${error}`,true)
        console.error("Error:", error);
    }finally {
        form_sending = false;
        updateUI();
  }
}