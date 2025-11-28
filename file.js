console.log('hello')
let button = document.getElementById('addtask');
let todo = document.getElementById('task');  

let dolist= document.getElementById('list')

let listValue= new Array();

button.addEventListener("click",(event) => {
    if( todo.value != ''){
        document.getElementById('text1').innerText='Double click to complete the Task';
        document.createElement("p").innerText='if the task completed the double click'
        listValue.push(todo.value);
        console.log(listValue)
        dolist.innerHTML +=`<li id="${listValue.length-1}"><button ondblclick="completelist(${listValue.length-1})">${todo.value}</button></li>`;
        todo.value= '';
    }
    
})

let finishlist= document.getElementById('finishedlist');
function completelist(id){
    document.getElementById('text2').innerText='Completed Task';
    finishlist.innerHTML+=`<div>${listValue[id]}</div>`;
    document.getElementById(id).style.display='none';
}
