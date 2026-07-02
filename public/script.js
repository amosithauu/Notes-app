const form = document.getElementById("note-form");
const input = document.getElementById("note-input");
const list = document.getElementById("notes-list");

async function fetchNotes() {
  const res = await fetch("/api/notes");
  const notes = await res.json();
  renderNotes(notes);
}

function renderNotes(notes) {
  list.innerHTML = "";
  notes.forEach((note) => {
    const li = document.createElement("li");
    li.textContent = note.text;

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = () => deleteNote(note.id);

    li.appendChild(delBtn);
    list.appendChild(li);
  });
}

async function deleteNote(id) {
  await fetch(`/api/notes/${id}`, { method: "DELETE" });
  fetchNotes();
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  await fetch("/api/notes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  input.value = "";
  fetchNotes();
});

fetchNotes();
