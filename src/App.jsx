import { useState } from 'react'
import './App.css'
import todosData from './todosData'
import Todo from './components/Todo'



function App() {
  
  const todoElements = todosData.map((data) => {
    return <Todo key={data.id} {...data} />
  })


  return (
    <div className='App'>
      {todoElements}
    </div>
    
  )
}

export default App
