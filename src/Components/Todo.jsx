import { useState } from "react"
export default function Todo() {
    const [input, setInput] = useState("")
    const [todo, setTodo] = useState([])
    const [index, setIndex] = useState("")

    function AddTodo() {
        const cloneTodo = [...todo];
        cloneTodo.push(input);
        setTodo(cloneTodo);
        setInput("");
        console.log(todo);
    }

    function onTyping(e) {
        setInput(e.target.value)
    }

    function updateTodo() {
        const cloneTodo = [...todo]
        cloneTodo[index] = input
        setTodo(cloneTodo)
        setInput("")
        setIndex("")
    }

    function editTodo(index) {
        const cloneTodo = [...todo]
        const value = cloneTodo[index]
        setInput(value)
        setIndex(index)
    }

    function deleteTodo(index) {
        const cloneTodo = [...todo]
        cloneTodo.splice(index, 1)
        setTodo(cloneTodo)
    }

    return (
        <div className="container">
            <header>
                <h1>My Tasks</h1>
                <p>Add your daily routine tasks.</p>
            </header>
            <div className="input-group">
                <input className="search" value={input} type="text" placeholder="Enter any text?" onChange={onTyping}></input>
                {index !== "" ? (
                    <button className="create-update" onClick={updateTodo}>Update task</button>
                ) : (
                    <button className="create-add" onClick={AddTodo}><b>+</b>Add task</button>
                )}
            </div>
            <ul>
                {
                    todo.map((v, index) => {
                        return (
                            <li>
                                {v} <br /><button className="del-btn" onClick={() => deleteTodo(index)}></button>
                                <button className="edit-btn" onClick={() => editTodo(index)}></button>
                            </li>
                        )
                    })
                }
            </ul>
        </div>
    );
}
