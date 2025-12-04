const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

// DOM Objects
const statusEl = document.getElementById("status");
const startBtn = document.getElementById("start-btn");
const stopBtn = document.getElementById("stop-btn");
const saveBtn = document.getElementById("save-btn");
const textOutput = document.getElementById("text-output");
const notesList = document.getElementById("notes-list");
const deleteAllBtn = document.getElementById("deleteAll-btn");

// Variables
let recognition;
let listening = false;
let notes = [];

// check browser for Speech recognition API
if (!SpeechRecognition) {
  statusEl.textContent = "Your browser does not support SpeechRecognition API. Try Chrome on desktop.";
  startBtn.disabled = true;
  stopBtn.disabled = true;
} else {
  recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = true;
  recognition.continuous = true;

  // Handle speech results
  recognition.onresult = (event) => {
    let text = "";

    for (let i = 0; i < event.results.length; i++) {
      text += event.results[i][0].transcript;
    }
    textOutput.value = text;
  };

  // recognition starts
  recognition.onstart = () => {
    statusEl.textContent = "Listening... speak now.";
    listening = true;
    startBtn.disabled = true;
    stopBtn.disabled = false;
  };

  // recognition stops
  recognition.onend = () => {
    statusEl.textContent = "Stopped listening.";
    listening = false;
    startBtn.disabled = false;
    stopBtn.disabled = true;
  };

  // handling error
  recognition.onerror = (event) => {
    statusEl.textContent = "Error: " + event.error;
  };
}

// Begin listening
startBtn.addEventListener("click", () => {
  if (!recognition || listening) return;
  recognition.start();
});

// Stop listening
stopBtn.addEventListener("click", () => {
  if (!recognition || !listening) return;
  recognition.stop();
});

// Save note button
saveBtn.addEventListener("click", () => {
  const note = textOutput.value.trim();
  if (!note) {
    alert("There is no text to save!");
    return;
  }
  notes.push(note);
  renderNotes();
  textOutput.value = "";
});

//Delete all notes
    deleteAllBtn.addEventListener("click", () => {
      if (notes.length === 0) {
        alert("No notes to delete.");
        return;
      }

      if (confirm("Are you sure you want to delete ALL notes?")) {
        notes = [];
        renderNotes();
      }  
    })

// Delete one note
function deleteNote(index) {
  notes.splice(index, 1);
  renderNotes();
}

// Display Saved Notes (with delete button for each)
function renderNotes() {
  notesList.innerHTML = "";
  notes.forEach((note, index) => {
    const div = document.createElement("div");
    div.className = "note";

    const textSpan = document.createElement("span");
    textSpan.textContent = (index + 1) + ". " + note;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", () => {
      deleteNote(index);
    });

    div.appendChild(textSpan);
    div.appendChild(deleteBtn);

    notesList.appendChild(div);
  });
}