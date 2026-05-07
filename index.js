const { showList, addNote, deleteNote, showNote, editNote } = require("./note");

console.log(process.argv);

const commend = process.argv[2];


if (commend === "add") {
  const title = process.argv[3];
const content = process.argv[4];
  addNote(title, content);
} else if (commend === "list") {
  showList();
} else if (commend === "delete") {
  const title = process.argv[3];
  deleteNote(title);
} else if (commend === "read") {
  const title = process.argv[3];
  showNote(title);
}else if(commend === 'edit') {
  const id = process.argv[3]
const title = process.argv[4];
const content = process.argv[5];
  editNote(id , title ,content)
}
else {
  console.log("Somthing Wrong");
}
