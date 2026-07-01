document.querySelector(`#add-btn`).onclick = function(){
    var inputValue = document.querySelector('#todo-input').value.trim();
    
    if(inputValue.length == 0){
        alert("Please Enter a Task");
    }
    else if(/^\d{11,}$/.test(inputValue)){
        alert("Please Enter a Valid Task");
    }
    else{
        document.querySelector('#todo-list').innerHTML += `
            <div class="todo-item">
                <span class="todo-text">
                    ${document.querySelector('#todo-input').value}
                </span>
                <button class="delete-btn">
                    <i class="far fa-trash-alt"></i>
                </button>
            </div>
        `;
        var current_tasks = document.querySelectorAll(".delete-btn");
        for(var i=0; i<current_tasks.length; i++){
            current_tasks[i].onclick = function(){
                this.parentNode.remove();
            }
        }
        var tasks = document.querySelectorAll(".todo-item");
        for(var i=0; i<tasks.length; i++){
            tasks[i].onclick = function(){
                this.classList.toggle('is-completed');
            }
        }
        document.querySelector("#todo-input").value = "";
    }
}