const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const DB_FILE = path.join(__dirname, "notes.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function loadNotes() {
  if (!fs.existsSync(DB_FILE)) return [];
  return JSON.parse(fs.readFileSync(DB_FILE, "utf-8"));
}

function saveNotes(notes) {
  fs.writeFileSync(DB_FILE, JSON.stringify(notes, null, 2));
}

// GET all notes
app.get("/api/notes", (req, res) => {
  res.json(loadNotes());
});

// POST a new note
app.post("/api/notes", (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: "text is required" });

  const notes = loadNotes();
  const note = { id: Date.now(), text, created: new Date().toISOString() };
  notes.push(note);
  saveNotes(notes);
  res.status(201).json(note);
});

// DELETE a note
app.delete("/api/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const notes = loadNotes();
  const filtered = notes.filter((n) => n.id !== id);
  if (filtered.length === notes.length) {
    return res.status(404).json({ error: "note not found" });
  }
  saveNotes(filtered);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Notes API running at http://localhost:${PORT}`);
});
