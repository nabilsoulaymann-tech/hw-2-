
const form = document.getElementById('form');
const list = document.getElementById('list');
notes = JSON.parse(localStorage.getItem('notes')) || [] ;
DisplayNotes();
form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const note = e.target.elements.note.value ;
    if (e.target.elements.note.value  == ''){
        alert('VOID')
    } 
    else{
    notes.push(note);
    localStorage.setItem('notes',JSON.stringify(notes));
    DisplayNotes()}
});
function DisplayNotes(){
list.innerHTML = '';
notes.forEach(note => {
   const item = document.createElement('li');
   item.innerHTML=`<input type="text" value="${note}" readonly>`;
   list.appendChild(item);
   list.classList.add('style');
   const dlete = document.createElement('button');
   dlete.innerHTML = 'Delete';
   dlete.classList.add('buttons');
   item.appendChild(dlete);
   dlete.addEventListener('click',(e)=>{
   notes = notes.filter(t => t != note);
   localStorage.setItem('notes',JSON.stringify(notes));
   DisplayNotes();
})  ;
})}
DisplayNotes();


