const input = document.querySelector("#input-task")
const btn = document.querySelector(".btn")
const list = document.querySelector("#list")
const tasks=[]
console.log(list)

function addtask(){
if (input.value) {
    tasks.push(input.value)
    input.value=""
    display()
    setTask()
}
else{
    alert("we cannot add empty task")
}
    
}

function display(){
    list.innerHTML=""
    for (let i = 0; i < tasks.length; i++) {
        list.innerHTML +=`
         <li>${tasks[i]} <span onclick="deletetask(${i})">&times;</span></li>
  
        
        `
        
    }
}
 function deletetask(index){

tasks.splice(index,1)
display()
setTask()
 }

 function checked(e){
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked")
    }
    setTask()
 }

function Enter(e){
    if (e.key === "Enter") {
        addtask()
        
    }
}


btn.addEventListener("click" , addtask)
list.addEventListener("click" , checked)
input.addEventListener("keydown", Enter)


function setTask(){
    localStorage.setItem("lists" , list.innerHTML  )
}
function loadtask(){
    list.innerHTML = localStorage.getItem("lists")
    
}


loadtask()



function displaycompletedTask() {
    return document.querySelectorAll("#list li.checked")
}

console.log(displaycompletedTask())

