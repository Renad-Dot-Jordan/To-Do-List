
// Title 
const title = document.querySelector(".title");
title.textContent = "To Do List";

// 1. Read (Access To Elements)
const input = document.querySelector(".form-control");
const button = document.querySelector("#button-add");
const taskList = document.querySelector("#taskList");
const resetBtn = document.querySelector("#button-reset");

button.onclick = () => {
    // 2. Create Tasks
    const task = document.createElement("div");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    
    const text = document.createElement("span");
    text.textContent = input.value; 
    text.style.color = "white"; 

    // --- Create Delete Button ---
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete"; 
    delBtn.style.color = "red";             
    delBtn.style.textDecoration = "underline"; 
    delBtn.style.marginLeft = "20px";       
    delBtn.style.background = "none";       
    delBtn.style.border = "none";           

    // --- Create Edit Button ---
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.style.color = "yellow";         
    editBtn.style.textDecoration = "underline"; 
    editBtn.style.marginLeft = "15px";      
    editBtn.style.background = "none";
    editBtn.style.border = "none";

    // 3. Actions (Delete & Edit)
    delBtn.onclick = () => {
        task.remove(); 
    };

    editBtn.onclick = () => {
        input.value = text.textContent;
        task.remove(); 
    };

    // 4. Update
    checkbox.onchange = () => {
        if (checkbox.checked) {
            text.style.textDecoration = "line-through"; 
            taskList.append(task); 
        } else {
            text.style.textDecoration = "none";
            taskList.prepend(task); 
        }
    };

    // 5. Reset
    resetBtn.onclick = () => {
    taskList.innerHTML = ""; 
    };

    // Append 
    task.append(checkbox);
    task.append(text);
    task.append(delBtn);  
    task.append(editBtn); 
    
    taskList.append(task); 
    input.value = ""; 
};