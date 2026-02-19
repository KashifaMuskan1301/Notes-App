// load notes from local storage
let notes = JSON.parse(localStorage.getItem("notes")) || [];

displayNotes();

function addNote(){

    let input = document.getElementById("noteInput");
    let text = input.value.trim();

    if(text===""){
        alert("Enter note");
        return;
    }

    notes.push(text);

    saveNotes();
    displayNotes();

    input.value="";
}

function displayNotes(){

    const container = document.getElementById("notesContainer");
    container.innerHTML="";

    notes.forEach((note,index)=>{

        let div = document.createElement("div");
        div.classList.add("note");

        div.innerHTML = `
            <p>${note}</p>
            <button class="edit" onclick="editNote(${index})">Edit</button>
            <button class="delete" onclick="deleteNote(${index})">Delete</button>
        `;

        container.appendChild(div);
    });
}

function deleteNote(index){
    notes.splice(index,1);
    saveNotes();
    displayNotes();
}

function editNote(index){

    let newText = prompt("Edit your note:", notes[index]);

    if(newText !== null){
        notes[index] = newText;
        saveNotes();
        displayNotes();
    }
}

function saveNotes(){
    localStorage.setItem("notes", JSON.stringify(notes));
}