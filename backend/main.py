from typing import List
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Notes API")

# Allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class NoteCreate(BaseModel):
    content: str

class Note(BaseModel):
    id: int
    content: str

notes: List[Note] = []
next_id = 1

@app.get("/notes", response_model=List[Note])
def get_notes():
    return notes

@app.post("/notes", response_model=Note, status_code=201)
def create_note(note: NoteCreate):
    global next_id
    new_note = Note(id=next_id, content=note.content)
    notes.append(new_note)
    next_id += 1
    return new_note

@app.delete("/notes/{note_id}", status_code=204)
def delete_note(note_id: int):
    for i, n in enumerate(notes):
        if n.id == note_id:
            notes.pop(i)
            return
    raise HTTPException(status_code=404, detail="Note not found")
