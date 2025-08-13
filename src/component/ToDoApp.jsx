import "../index.css"
 const TodoApp = ({index,todo,tname,setTname}) =>{

    const deleteTask = () =>{
        setTname(tname.filter((_,i)=> index !== i))
        alert('delete sucessfully')
        
    }

    return <li>
        {todo} <span onClick={deleteTask}> &times; </span>
    </li>
 }

 export default TodoApp