// import React, { useState } from 'react'
// import { useSelector,useDispatch } from 'react-redux'
// import { addTodo,removeTodo } from './Todoslice'

// function TodoApp() {
//     const [task,setTask]=useState('')
//     const todo = useSelector((state)=>state.todo)
//     const dispatch = useDispatch()
//     const handle =()=>{
//         dispatch(addTodo(task))
//         setTask('')
//     }
//   return (
//     <div>
//        <h1>TodoList</h1>
//        <input type="text" value={task} placeholder='enter a new list:' onChange={(e)=>setTask(e.target.value)}/>
//        <button onClick={handle}>add</button>
//        <ul>
//         {
//             todo.map((t,index)=>(
//                 <li key={index}>
//                     {t.text}
//                     <button onClick={()=>dispatch(removeTodo())}>delt</button>
//                 </li>
//             ))
//         }
//        </ul>
//     </div>
//   )
// }

// export default TodoApp
import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { increment,decrement,incrementAsync } from './Todoslice'

function TodoApp() {
    const count = useSelector((state)=>state.counter.value)
    const dispatch = useDispatch()
  return (
    <div>
      <h1>counter: {count}</h1>
      <button onClick={()=>dispatch(increment())}>+</button>
      <button onClick={()=>dispatch(decrement())}>-</button>
      <button onClick={()=>dispatch(incrementAsync())}>add 5 </button>
    </div>
  )
}

export default TodoApp