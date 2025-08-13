import { useState } from "react";
import TodoApp from "./component/ToDoApp";
import "./index.css"

 function App () {

const[tname,setTname] = useState([])

  const handleTodo = (e) =>{
    e.preventDefault();
    let inputValue = e.target.todo.value;
    if(!tname.includes(inputValue))
    {
      setTname([...tname,inputValue])
      e.target.reset("")

    }else{
      alert(`already exist-: ${inputValue}`)
    }
  }

  const List = ({index,todo,tname,setTname}) =>(
    <TodoApp  index={index} todo={todo} tname={tname} setTname={setTname}/>
  )

  return(
    <>
    <h1>ToDo</h1>
    <form onSubmit={handleTodo}>
      <input type="text" name="todo" placeholder="enter a task"/>
      <button>Add</button>
    </form>
    <ul>
{
  tname.map((todo,index)=>(
    <List index={index} todo={todo} tname={tname} setTname={setTname}/>
  ))
}
    </ul>
    </>
  )

 }

 export default App;