import { useEffect, useState } from "react";  
import "./App.css";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {
    const res = await axios.get("http://localhost:5000/todos");
    setTodos(res.data);
  };

  const addTodo = async () => {
    if (!todo) return alert("Enter a todo");
    await axios.post("http://localhost:5000/add", { title: todo });
    setTodo("");
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/delete/${id}`);
      fetchTodos(); // refresh list
    } catch (error) {
      console.log(error);
    }
  };


  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="app">
      <h2>📝 MERN Todo App</h2>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter your task..."
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <ul className="todo-list">
        {todos.map((t) => (
          <li key={t._id}>
            <span>{t.title}</span>
            <button onClick={() => deleteTodo(t._id)}></button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
