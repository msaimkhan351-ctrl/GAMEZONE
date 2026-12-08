
console.log("Welcome to GAMEZONE!");

alert("Welcome to GAMEZONE Gaming World!");

// GAMEZONE CHATBOT

const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");

function sendMessage() {
    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    // Show user message
    const userMessage = document.createElement("p");
    userMessage.className = "user-message";
    userMessage.textContent = message;
    chatMessages.appendChild(userMessage);

    // Clear input
    userInput.value = "";

    // Generate bot reply
    const botMessage = document.createElement("p");
    botMessage.className = "bot-message";
    botMessage.textContent = getBotReply(message);

    chatMessages.appendChild(botMessage);

    // Scroll to latest message
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotReply(message) {
    const text = message.toLowerCase();

    if (text.includes("hello") || text.includes("hi")) {
        return "Hello gamer! Welcome to GAMEZONE. 🎮";
    }

    if (text.includes("minecraft")) {
        return "Minecraft is a sandbox game where you can build, explore and survive!";
    }

    if (text.includes("free fire")) {
        return "Free Fire is a battle royale game. Practice your skills and teamwork!";
    }

    if (text.includes("valorant")) {
        return "Valorant is a tactical FPS game. Learn the agents and improve your aim!";
    }

    if (text.includes("mario")) {
        return "Mario is a classic platform adventure. Have fun playing!";
    }

    if (text.includes("bye")) {
        return "Goodbye gamer! See you in GAMEZONE. 👋";
    }

    return "Interesting question! I'm still learning. Try asking me about Minecraft, Free Fire, Valorant or Mario.";
}

// Send button
sendBtn.addEventListener("click", sendMessage);

// Press Enter to send
userInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});
