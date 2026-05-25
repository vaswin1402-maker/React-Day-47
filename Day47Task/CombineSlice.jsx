import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "../redux/counterSlice";
import { addTodo, toggleTodo } from "../redux/todosSlice";

function CombineSlice() {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter.value);
  const todos = useSelector((state) => state.todos.todos);
  const [text, setText] = useState("");

  const handleAddTodo = () => {
    if (text.trim() !== "") {
      dispatch(addTodo(text));
      setText("");
    }
  };

  return (
    <div>
      <h1>Redux Toolkit Example</h1>
      <h2>Counter: {count}</h2>

      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>

      <hr />
      <h2>Todo List</h2>

      <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter todo"/>
      <button onClick={handleAddTodo}>Add Todo</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id} onClick={() => dispatch(toggleTodo(todo.id))}
            style={{
              cursor: "pointer",
              textDecoration: todo.completed
                ? "line-through"
                : "none",
            }}
          >
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CombineSlice;