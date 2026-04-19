const fs = require("fs")
const filePath = "./task.json"


const loadTask = ()=>{
    try {
        const dataBuffer = fs.readFileSync(filePath)
        const dataJSON = dataBuffer.toString()
        return JSON.parse(dataJSON)
    } catch (error) {
        return []
    }
}

const saveTasks = (tasks) => {
    const dataJSON = JSON.stringify(tasks)
    fs.writeFileSync(filePath, dataJSON)
}


const addTask = (task) => {
    const tasks = loadTask()
    tasks.push(task)
    saveTasks(tasks)
    console.log(`Your Task Added :- ${task}`);
    
}

const listTask = () => {
    const tasks = loadTask()

    tasks.forEach((task, index) => {
        console.log(`${index + 1} - ${task}`)
    })
}

const removeTask = (taskToRemove) => {
    const tasks = loadTask()

    const filteredTasks = tasks.filter(task => task !== taskToRemove)

    saveTasks(filteredTasks)

    console.log(`Task removed: ${taskToRemove}`)
}


const command = process.argv[2]
const argument = process.argv[3]


if( command === 'add'){
    addTask(argument)
}else if(command === 'list'){
    listTask()
}else if(command === 'remove'){
    removeTask(argument)
}else{
    console.log('Command not found!');
    
}