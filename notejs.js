const btnEl = document.getElementById("btn");
const appEl = document.getElementById("app"); 



//get notes from local storgae 

function getNotes() { 
    return JSON.parse(localStorage.getItem("note-app") || "[] " ); 
}

//save notes to local storage 
function savenotes(notes) { 
    localStorage.setItem("note-app",JSON.stringify(notes)); 
}


function createNoteEl(id,content ) {  
    const element = document.createElement("textarea"); 
    element.classList.add("note"); 
    element.placeholder = "Empty Note"; 
    element.value = content; 


    //delete Note 

    element.addEventListener('dblclick', ()=> { 
        const warning = confirm("Do you want to delete this note ? "); 

        if (warning) {  
            deleteNote(id, element); 

        }
    }); 

    element.addEventListener("input", ()=> { 
        updateNote(id,element.value); 
    }); 


    return element;

}

function updateNote(id, content) { 
    const notes = getNotes(); 

    const target = notes.filter((note) => note.id == id )[0]; 

    target.content = content; 

    savenotes(notes); 
}

function deleteNote(id, element) { 
    const notes = getNotes().filter((note) => note.id != id);  

    savenotes(notes); 
    appEl.removeChild(element); 

}

//add new note 

function addNote() { 
    const notes = getNotes(); 

    //new note oject 
    const noteobj = { 
        id: Math.floor(Math.random() * 100000),
        content: "",
    }; 

    ///create text area element 
    const noteEl = createNoteEl(noteobj.id, noteobj.content); 

    //add note before button  
    appEl.insertBefore(noteEl,btnEl);  

    //add noteobj to array 

    notes.push(noteobj); 

    savenotes(notes); 


} 

//show saved notes on page load 

getNotes().forEach(note => {  
    const noteEl = createNoteEl(note.id, note.content ); 
    appEl.insertBefore(noteEl,btnEl); 


}); 

btnEl.addEventListener("click", addNote  )

