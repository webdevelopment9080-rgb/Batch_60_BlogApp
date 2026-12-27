import React, { useEffect, useState } from 'react'

function TodoList() {

const [todos, setTodos] = useState(()=>{
    try {
        return JSON.parse(localStorage.getItem("todos") || "[]")
    } catch (e) {
        return []
    }
})

const [text, setText] = useState("");


useEffect(()=>{


    localStorage.setItem("todos", JSON.stringify(todos));


},[todos])



const addTodo = ()=>{

    const value = text.trim();
    if (!value) {
        return;
    }
    setTodos([...todos, {id: Date.now(), text: value, done: false}])

}

const toggle = (id)=>{
 setTodos(todos.map((t)=>{ 
    
   return t.id === id ? {...t, done:!t.done} : t}))

}

const remove = (id)=>{
    setTodos(todos.filter((t)=> t.id !== id ))
}


  return (
    <div>
      
      <div>


        <h2>Todo</h2>
        <div>

        <input value={text}
        onChange={(e)=>{
            setText(e.target.value)
        }}
        onKeyDown={(e)=> e.key === "Enter" && addTodo()}
        placeholder='Add Todo'
        />
        <button onClick={addTodo}>Add</button>



        </div>

        {todos.length === 0 && <p>No Tasks Added Yet.</p>}
        <ul>
        {
            todos.map((t)=>{

                return <li key={t.id}>
                    <input type="checkbox" checked={t.done} onChange={()=>{
                        toggle(t.id)
                    }}/>

                    <span>

                        {t.text}
                    </span>

                    <button onClick={()=>{

                        remove(t.id)
                    }}>Remove ❌</button>
                </li>


            })

        }

        </ul>

      </div>
    </div>
  )
}

export default TodoList
