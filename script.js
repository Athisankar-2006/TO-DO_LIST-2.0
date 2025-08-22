document.addEventListener('DOMContentLoaded',()=>{
   
   
    const todoinput=document.getElementById('todo-input');
   const addtaskbtn=document.getElementById('add-task');
   const todolist=document.querySelector('.list1-container');


   let tasks= JSON.parse(localStorage.getItem("tasks"))||[];


   tasks.forEach((task) => renderTasks(task));



   addtaskbtn.addEventListener('click',()=>{
    const taskText=todoinput.ariaValueMax.trim();
    if(taskText==="") return;

    //create a new task object

    const newTask={
        id: Date.now(),
        Text:taskText,
        completed:false
    }
    //add the new task to the task arry

    tasks.push(newTask);
    saveTasks();
    todoinput.value=""; //clear the input
    console.log(tasks);
   })

   function renderTasks(task){
    console.log("rendering",task);
   }


   function saveTasks(){
    localStorage.setItem('tasks',JSON.stringify(tasks))
   }
})