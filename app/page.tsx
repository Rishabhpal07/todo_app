'use client'
import { useEffect, useState } from "react";
type Todo={
   id:number;
   text:string;
   completed:boolean;
}
export default function Home() {
  const [todos,setTodos]=useState<Todo[]>([])
  const [input,setInput]=useState("");

  useEffect(()=>{
    const saved=localStorage.getItem('todos')
    if(saved){
      setTodos(JSON.parse(saved))
    }
  },[])
   
  useEffect(()=>{
    localStorage.setItem("todos",JSON.stringify(todos))
  },[todos]);

  const addTodo=()=>{
     if(!input) return 
     const newTodo:Todo={
      id:Date.now(),
      text:input,
      completed:false
     }
     setTodos((prev)=>[...prev,newTodo])
     setInput("");
  }


  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  //more tha one todo completed at a time
  // const toggleTodo = (id: number) => {
  //   setTodos((prev) =>
  //     prev.map((t) =>
  //       t.id === id ? { ...t, completed: !t.completed } : t
  //     )
  //   );
  // };



  // Only ONE todo can be completed at a time
  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          return { ...t, completed: !t.completed };
        }
        return { ...t, completed: false };
      })
    );
  };

  const Total=todos.length;
  const completed=todos.filter((t)=>t.completed).length
  const pending=Total-completed
  return (
      <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-4">
         <h1 className="text-4xl font-medium text-center">Todo App</h1>
       {/*  input */}
         <div className="flex gap-2 mb-4 mt-3 ">
          <input
            value={input}
            placeholder="enter todo"
            onChange={(e)=>setInput(e.target.value)}
            className="flex-1 border rounded-lg p-2 "
          />
          <button onClick={addTodo}
              className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
          >
            Add
          </button>
         </div>
         {/* counts */}
         <div className="flex justify-between text-gray-600 text-sm">
          <span>Total:{Total}</span>
          <span>completed:{completed}</span>
          <span>pending:{pending}</span>
         </div>
          {/* map todos */}
          <ul className="space-y-2">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center gap-2 bg-gray-50 border rounded-lg px-3 py-2"
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="h-4 w-4"
              />
              <span
                className={`flex-1 ${
                  todo.completed
                    ? "line-through text-gray-400"
                    : "text-gray-800"
                }`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-500 hover:text-red-700 text-sm"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        </div>
      </main>
  );
}
