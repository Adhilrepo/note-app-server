
const fs = require("fs");

function loadNote() {
  try {
    const data = fs.readFileSync("data.json");
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function saveNote(note) {
  fs.writeFileSync("data.json", JSON.stringify(note, null, 2));
}

const addNote = (title, content) => {

  console.log(title)

  let note = loadNote();
 
 
   const newNote = {
    id : Date.now(),
    title : title,
    content : content
  }

  let duplicate = note.find((no) => no.title == title);

  if (duplicate) {
    console.log("Note already exists!");
    return;
  }

  note.push(newNote);
  saveNote(note);
  console.log("Note Added");
};
const showList = () => {
  const note = loadNote();
  console.log("Notes \n");

  note.forEach((not) => console.log(not));
};

const deleteNote = (title) => {
  const notes = loadNote();

   let noteId = notes.find((no) => no.title === title);
console.log(noteId.id);

if (!noteId){
  console.log("Note is note found")
}
   
  const filtered = notes.filter((note) => note.id != noteId.id);

  console.log(filtered);
  
  if (filtered.length == notes.length) {
    console.log("Note not found");
    return;
  }
  saveNote(filtered);
  console.log("Note deleted");
};
const showNote = (title) => {
  const notes = loadNote();
   let noteId = notes.find((no) => no.title === title);
  console.log(notes);

  const note = notes.find((note) => note.id == noteId.id);

  if (!note) {
    console.log("Note not found");
    return;
  }

  console.log("Title:", note.title);
  console.log("Content:", note.content);
};


const editNote = (id , title ,newNote)=>{
const notes = loadNote();

console.log( id, title , newNote);

const note = notes.find((note) => note.id == id);

if (!note){
 console.log(
  'Note note found');
}

note.title = title;
note.content = newNote;

saveNote(notes)

 console.log('✏️ Note updated successfully');

}

module.exports = { addNote, showList, deleteNote, showNote,editNote };
