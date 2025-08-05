const prompts = [
  "What made you smile today?",
  "What is something you’re grateful for?",
  "How are you feeling right now?",
  "What was the highlight of your day?",
  "What’s one thing you want to improve tomorrow?"
];

let currentPromptIndex = 0;
const chatBox = document.getElementById("chatBox");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const entryList = document.getElementById("entryList");
const searchInput = document.getElementById("searchInput");

let journalEntries = JSON.parse(localStorage.getItem("journalEntries")) || [];

function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.className = sender;
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function showNextPrompt() {
  if (currentPromptIndex < prompts.length) {
    addMessage(prompts[currentPromptIndex], "bot");
  } else {
    addMessage("Thanks for journaling today! Come back tomorrow 😊", "bot");
  }
}

function saveEntry(prompt, response) {
  const entry = { prompt, response, time: new Date().toLocaleString() };
  journalEntries.unshift(entry);
  localStorage.setItem("journalEntries", JSON.stringify(journalEntries));
  updateEntryList();
}

function updateEntryList() {
  entryList.innerHTML = "";
  const query = searchInput.value.toLowerCase();

  journalEntries
    .filter(e => e.prompt.toLowerCase().includes(query) || e.response.toLowerCase().includes(query))
    .forEach((entry, index) => {
      const div = document.createElement("div");
      div.className = "entry";
      div.innerHTML = `
        <strong>${entry.prompt}</strong><br/>
        ${entry.response}<br/>
        <small>${entry.time}</small>
        <button onclick="shareEntry(${index})">Share</button>
      `;
      entryList.appendChild(div);
    });
}

function shareEntry(index) {
  const entry = journalEntries[index];
  const shareData = {
    title: "My Journal Entry",
    text: `📝 ${entry.prompt}\n✍️ ${entry.response}`
  };

  if (navigator.share) {
    navigator.share(shareData)
      .then(() => console.log("Shared successfully!"))
      .catch(err => console.error("Sharing failed", err));
  } else {
    alert("Sharing not supported on this device.");
  }
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const input = userInput.value.trim();
  if (!input) return;

  addMessage(input, "user");

  if (currentPromptIndex < prompts.length) {
    saveEntry(prompts[currentPromptIndex], input);
    currentPromptIndex++;
    setTimeout(showNextPrompt, 600);
  }

  userInput.value = "";
});

searchInput.addEventListener("input", updateEntryList);

// Initial prompt and entries
showNextPrompt();
updateEntryList();
