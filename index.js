function addTask(){
    let input = document.getElementById("inputBox");
    let list = document.getElementById("list");

    if(!input || !list){
        ("Element not found (ID check karo)");
        return;
    }
        let task = input.value;
        if(task ===""){
            alert("Enter task");
            return;
        }
        let li = document.createElement("li");
        li.innerHTML = task +  "<span onclick='removeTask(this)'>X</span>";
        list.appendChild(li);
        input.value = "";
    }
    function removeTask(el){
        el.parentElement.remove();
    }