const rl = require("readline");
const fs =require("fs");
const path = require("path")

const filePath = path.join(__dirname, "notes.json");

if(!fs.existsSync(filePath)){
    fs.writeFileSync(filePath, JSON.stringify([]))
}

const readline = rl.createInterface({
    input : process.stdin,
    output : process.stdout
})

function addNote (note){
    const notes = JSON.parse(fs.readFileSync(filePath, "utf-8"));

    let id;

    if(notes.length === 0){
        id="1";
    }else{
        id = `${notes.length + 1}`;
    }

    const newNote = {
        id : id,
        note,
        createdAt : new Date().toISOString(),
        updatedAt : null
    }
    notes.push(newNote)   
    fs.writeFileSync(filePath, JSON.stringify(notes, null, 2))
    console.log("Note added successfully");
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
            switch (choice){
                case "1" :
                    readline.question("Please write your note: ", (note)=>{     
                        addNote(note)
                        showMenu();
                     });
                     break;

                case "2" : 
                     const notes = JSON.parse(
                       fs.readFileSync(filePath, "utf-8")
                     );
                     console.log(notes);
                     break;
                case "6":
                    readline.close();
                    break; 
                default: 
                    console.log("Invalid Option. Try Again...");
                    showMenu()
            }
        } )
}

showMenu()

// console.log(__dirname);