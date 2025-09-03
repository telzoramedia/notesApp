const noteText = document.getElementById("noteText");
const addNoteBtn = document.getElementById("addNoteBtn");
const notesList = document.getElementById("notesList");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

// Render notes
function renderNotes() {
  notesList.innerHTML = "";
  notes.forEach((note, index) => {
    const noteEl = document.createElement("div");
    noteEl.classList.add("note");
    noteEl.innerHTML = `
      <p>${note}</p>
      <div>
        <button class="edit" onclick="editNote(${index})">Edit</button>
        <button class="delete" onclick="deleteNote(${index})">Delete</button>
      </div>
    `;
    notesList.appendChild(noteEl);
  });
}

// Add note
addNoteBtn.addEventListener("click", () => {
  const text = noteText.value.trim();
  if (text !== "") {
    notes.push(text);
    localStorage.setItem("notes", JSON.stringify(notes));
    noteText.value = "";
    renderNotes();
  }
});

// Delete note
function deleteNote(index) {
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  renderNotes();
}

// Edit note
function editNote(index) {
  const newText = prompt("Edit your note:", notes[index]);
  if (newText !== null && newText.trim() !== "") {
    notes[index] = newText.trim();
    localStorage.setItem("notes", JSON.stringify(notes));
    renderNotes();
  }
}

// Initial render
renderNotes();
