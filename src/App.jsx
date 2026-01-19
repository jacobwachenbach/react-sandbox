import { useState } from 'react'
import './App.css'
import todosData from './todosData'
import Todo from './components/Todo'




function App() {
  const [addInput, setAddInput] = useState("")
  const [todo, setTodo] = useState(todosData)

  const deleteTodo = (idToDelete) => {
    const updatedTodos = todosData.filter(ftodo => ftodo.id !== idToDelete)
    setTodo(updatedTodos)
  }

  const todoElements = todo.map((data) => {
    return <Todo key={data.id} {...data} onDelete={deleteTodo}/>
  })

  function addTask(note) {
    if (note.trim() === "") return;

    const newTodo = {
      id: Date.now(), // Generate a unique ID
      note: note,      
    };
    setTodo(prevTodos => [...prevTodos, newTodo]);
    setAddInput("")
  }

  

  const handleInputChange = (event) => {
    setAddInput(event.target.value);
  }


  return (
    <div className='App'>
      <input placeholder='Add task' 
      value={addInput} 
      onChange={handleInputChange} />
      <button onClick={() => addTask(addInput)}>Add</button>
      {todoElements}
    </div>
    
  )
}

export default App
