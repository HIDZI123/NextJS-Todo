"use client";

import { useState, KeyboardEvent } from "react";


interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: string;
}

const Todo = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputVal, setInputVal] = useState<string>("");

  const addTodo = (): void => {
    if (inputVal.trim() !== "") {
      const newTodo: Todo = {
        id: Date.now(),
        text: inputVal,
        completed: false,
        createdAt: new Date().toLocaleString(),
      };

      setTodos([...todos, newTodo]);
      setInputVal("");
    }
  };

  const toggleTodo = (id: number): void => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number): void => {
    setTodos(todos.filter((todo) => todo.id != id));
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  const clearCompleted = (): void => {
    setTodos(todos.filter((todo) => todo.completed != true));
  };

  const completedCount: number = todos.filter((todo) => todo.completed).length;
  const totalCount: number = todos.length;
  const progressPercentage: number =
    totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 text-black">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-800">
          My to do List
        </h2>

        <div className=" rounded-lg shadow-lg p-6 mb-6">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyUp={handleKeyPress}
              placeholder="What needs to be done?"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />

            <button
              onClick={addTodo}
              disabled={inputVal.trim() === ""}
              className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {" "}
              Add
            </button>
          </div>
        </div>

        {/* Stats Section */}

        {totalCount > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
            <div className="text-center text-gray-600">
              <span className="font-semibold">{completedCount}</span> of{" "}
              <span className="font-semibold">{totalCount}</span> tasks
              completed
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div
                className="bg-green-500 h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${progressPercentage}%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Todo List */}
        <div className="space-y-2">
          {todos.length === 0 ? (
            <div className="bg-white rounded-lg shadow-lg p-8 text-center text-gray-500">
              <div className="text-6xl mb-4">📝</div>
              <p className="text-lg">
                No tasks yet. Add one above to get started!
              </p>
            </div>
          ) : (
            todos.map((todo: Todo) => (
              <div
                key={todo.id}
                className={`bg-white rounded-lg shadow-lg p-4 flex items-center gap-3 transition-all duration-200 hover:shadow-xl ${
                  todo.completed ? "opacity-75" : ""
                } `}
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 cursor-pointer"
                />
                <div className="flex-1">
                  <p
                    className={`text-lg transition-all duration-200 ${
                      todo.completed
                        ? "line-through text-gray-500"
                        : "text-gray-800"
                    } `}
                  >
                    {" "}
                    {todo.text}{" "}
                  </p>
                  <p className="text-sm text-gray-400">
                    Created: {todo.createdAt}
                  </p>
                </div>

                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="px-3 py-1 text-red-500 hover:bg-red-50 rounded transition-colors"
                  title="Delete Task"
                  aria-label={`Delete Task: ${todo.text} `}
                >
                  X
                </button>
              </div>
            ))
          )}
        </div>

        {/* Clear Completed Button */}
        {completedCount > 0 && (
          <div className="mt-6 text-center ">
            <button
              onClick={clearCompleted}
              className="px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
            >
              Clear Completed ({completedCount})
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Todo;
