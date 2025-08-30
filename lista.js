const localStorageName='to-do-list-ms'

function validateIfExistNewTask(){
    let values= JSON.parse(localStorage.getItem(localStorageName) || "[]")
    let inputvalue=document.getElementById('task').value
    let exists=values.find(x => x.name == inputvalue)
    return !exists ? false : true 
}

function adc() {
    let input=document.getElementById('task');
    input.style.border=''
    //validation

    if (!input.value) {
        input.style.border='1px solid red'
        alert('Digite algo na sua lista')
    }
    else if(validateIfExistNewTask()){
        alert('já existe uma tarefa com essa descrição')
    }
    else{
        //increment to localstorage
        let values= JSON.parse(localStorage.getItem(localStorageName) || "[]")
        values.push({
            name: input.value
        })
        localStorage.setItem(localStorageName,JSON.stringify(values))
        ShowValues()
    }
    input.value=''
}
function ShowValues(){
    let values= JSON.parse(localStorage.getItem(localStorageName) || "[]")
    let list=document.getElementById("lista")
    list.innerHTML=''
    for(let i=0 ; i < values.length; i++){
        list.innerHTML+=`<li class='tarefas'>${values[i]['name']}<span  class='trash material-symbols-outlined' onclick='removeItems("${values[i]['name']}")'>delete</span></li>`
    }
}

function removeItems(data){
    let values= JSON.parse(localStorage.getItem(localStorageName) || "[]")
    let index= values.findIndex(x => x.name == data)
    values.splice(index,1)
    localStorage.setItem(localStorageName,JSON.stringify(values))
    ShowValues()
}

ShowValues()