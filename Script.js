// Elements
const chatbotBtn = document.getElementById("chatbot-icon");
const chatbotWindow = document.getElementById("chatbot");
const chatMessages = document.getElementById("chat");
const chatInput = document.getElementById("chat-input");
const chatSend = document.getElementById("send");

// CBT flow
const cbtSteps = [
  "Hi, I’m your CBT coach. How are you feeling today?",
  "Can you describe a negative thought you’ve had recently?",
  "Let’s challenge that thought: What evidence supports it? What evidence goes against it?",
  "Now let’s try reframing it in a more balanced way.",
  "Great job! Remember, thoughts are not facts. Want to set a self-care goal for today?"
];

let step = 0;

// Toggle chat window
chatbotBtn.addEventListener("click", () => {
  if (chatbotWindow.style.display === "flex") {
    chatbotWindow.style.display = "none";
    chatMessages.innerHTML = "";
    step = 0;
  } else {
    chatbotWindow.style.display = "flex";
    if (chatMessages.innerHTML === "") {
      addMessage("bot", cbtSteps[step]); // First bot message
    }
  }
});

// Send message
function sendMessage() {
  const userText = chatInput.value.trim();
  if (userText === "" || step >= cbtSteps.length) return;
  addMessage("user", userText);

  step++;
  if (step < cbtSteps.length) {
    setTimeout(() => addMessage("bot", cbtSteps[step]), 500);
  } else {
    setTimeout(() => addMessage("bot", "Thanks for chatting today 💜"), 500);
  }

  chatInput.value = "";
}

chatSend.addEventListener("click", sendMessage);

// Allow Enter key to send message
chatInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});

// Helper function
function addMessage(sender, text) {
  const msg = document.createElement("div");
  msg.className = sender === "user" ? "user-msg" : "bot-msg";
  msg.textContent = text;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

document.getElementById('contactForm').addEventListener('submit', function(event) { // Attach an event listener to the form for the 'submit' event
    event.preventDefault(); // Prevent form submission
    
    const name = document.getElementById('name').value.trim();   // User's name
    const email = document.getElementById('email').value.trim();    // User's email address
    const message = document.getElementById('message').value.trim();    
    
    if (name && email && message) {
        document.getElementById('feedback').classList.remove('hidden');
    } else {
        alert('Please fill out all fields!');
    }
});

// Community Chat logic
const communityChatBox = document.getElementById("community-chat-box");
const usernameInput = document.getElementById("usernameInput");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("send-btn");

function sendMessageCommunity() {
  const username = usernameInput.value.trim() || "Anonymous";
  const message = messageInput.value.trim();
  if (!message) return;

  const msgDiv = document.createElement("div");
  msgDiv.className = "chat-message";
  msgDiv.innerHTML = `<span class="meta">${username}:</span> <span class="text">${message}</span>`;
  communityChatBox.appendChild(msgDiv);
  communityChatBox.scrollTop = communityChatBox.scrollHeight;
  messageInput.value = "";
}

sendBtn.addEventListener("click", sendMessageCommunity);
messageInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessageCommunity();
});

document.getElementById('community-chat-box')
