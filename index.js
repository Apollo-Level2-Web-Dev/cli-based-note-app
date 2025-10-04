const rl = require("readline");
const fs =require("fs");
const path = require("path")

const filePath = path.join(__dirname, "notes.json");

if(!fs.existsSync(filePath)){
    fs.writeFileSync(filePath, JSON.stringify([]))
}

function loadNotes(){
    return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

function saveNotes(notes){
    fs.writeFileSync(filePath, JSON.stringify(notes, null, 2));
}

function generateId(notes){
    if(notes.length === 0){
        return 1;
    }

    //find the max id and add 1 with it
    return Math.max(...notes.map(note => note.id)) + 1;
}

const readline = rl.createInterface({
    input : process.stdin,
    output : process.stdout
})

function addNote (note){
    const notes = JSON.parse(fs.readFileSync(filePath, "utf-8"));

    // let id;

    // if(notes.length === 0){
    //     id="1";
    // }else{
    //     id = `${notes.length + 1}`;
    // }

    const newNote = {
        id : generateId(notes),
        note,
        createdAt : new Date().toISOString(),
        updatedAt : null
    }
    notes.push(newNote)   
    saveNotes(notes)
    console.log("✅ Note added successfully");
}

function listNotes() {
  const notes = loadNotes();
  if (notes.length === 0) {
    console.log("No notes found.\n");
    return;
  }
  notes.forEach((note) => {
    console.log(
      `ID No: ${note.id} : ${note.note} (Created: ${note.createdAt}${
        note.updatedAt ? ` | Updated: ${note.updatedAt}` : ""
      })`
    );
  });
  console.log("");
}

function getNote(id) {
  const notes = loadNotes();
  const note = notes.find((n) => n.id === Number(id));
  if (!note) {
    console.log("❌ Note not found\n");
    return;
  }
  console.log(note, "\n");
}

function updateNote(id, newNoteMessage) {
  const notes = loadNotes();
  const note = notes.find((n) => n.id === id);
  if (!note) {
    console.log("❌ Note not found\n");
    return;
  }
  note.note = newNoteMessage;
  note.updatedAt = new Date().toISOString();
  saveNotes(notes);
  console.log("✏️ Note updated successfully!\n");
}

function deleteNote(id) {
  let notes = loadNotes();
  let initialLength = notes.length;
  notes = notes.filter((n) => n.id !== id);
  if (notes.length === initialLength) {
    console.log("❌ Note not found\n");
    return;
  }
  saveNotes(notes);
  console.log("🗑️ Note deleted successfully!\n");
}

function showMenu(){
    console.log(`
        1. Add Notes
        2. List Notes
        3. Get Notes By Id
        4. Update Note
        5. Delete Note
        6. Exit
        `)

        readline.question("Select an option:", (choice)=> {
            switch (choice.trim()) {
              case "1":
                readline.question("Please write your note: ", (note) => {
                  addNote(note);
                  showMenu();
                });
                break;

              case "2":
                listNotes();
                showMenu();
                break;
              case "3":
                readline.question("Enter note ID: ", (id) => {
                  getNote(id.trim());
                  showMenu();
                });
                break;
              case "4":
                readline.question("Enter note ID to update: ", (id) => {
                  readline.question("Enter new text: ", (newNoteMessage) => {
                    updateNote(id.trim(), newNoteMessage);
                    showMenu();
                  });
                });
                break;
              case "5":
                readline.question("Enter note ID to delete: ", (id) => {
                  deleteNote(id.trim());
                  showMenu();
                });
                break;
              case "6":
                readline.close();
                break;
              default:
                console.log("Invalid Option. Try Again...");
                showMenu();
            }
        } )
}

showMenu()

// console.log(__dirname);