import {useState} from "react";

const Form = () => {
    
    const [taskInput,setTaskInput] = useState("");
    const [tasks, setTasks] = useState([]); // aca se guardan las tareas y esta vacio porque la inicio no hay tareas!
    // task = lo que escribe el usuario ---> hola
    
    const sendForm = (e) => {
        e.preventDefault();
        setTasks([...tasks, taskInput]); // los tres puntos son para hacer una copia del array y agregarle un nuevo elemento
        setTaskInput("");
    }


    const handleDelete = (id) => {
        const taskFiltered = tasks.filter((task, index) => id !== index); //va a filtrar
        setTasks(taskFiltered);
    }

    return (
    
<>
    <form onSubmit={(e) => sendForm(e)}> 
    <input
    onChange={(e) => {setTaskInput(e.target.value)}}
    placeholder="unatarea"
    value={taskInput} // aca me llega lo que dice el usuario
                    // en task queda guardado!!
    
    >
    </input>
    <button type="submit">agregar</button>

    
    </form>
    {tasks.length > 0 && tasks.map((task, index) => 
        (
        <div key={index}>
        <li>{task}</li>
        <button onClick={() => handleDelete(index)}>Eliminar</button>
        </div>
        )
    )}

    </>
    )

}

export default Form;

// los estados en react no se guardan, se reinician a su estado original.
// hay que prevenir ese por defecto desde el submit {linea 13}