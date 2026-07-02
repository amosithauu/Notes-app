# Notes App — REST API + Frontend

A small full-stack app: an Express REST API backed by a JSON file, with a plain HTML/CSS/JS frontend.

## Endpoints
- `GET /api/notes` — list all notes
- `POST /api/notes` — create a note (`{ "text": "..." }`)
- `DELETE /api/notes/:id` — delete a note

## Run it
```bash
npm install
npm start
```
Then open http://localhost:3000

## Stack
Node.js, Express, vanilla JavaScript (no frontend framework needed)
