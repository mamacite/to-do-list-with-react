

import { useState } from "react"
import TaskForm from "./components/TaskForm"
import TaskList from "./components/TaskList"
import FilterButtons from "./components/FilterButtons"
import "./App.css"

function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState("all")

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
    }
    setTasks([...tasks, newTask])
  }

  const toggleTask = (id) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const getFilteredTasks = () => {
    switch (filter) {
      case "active":
        return tasks.filter((task) => !task.completed)
      case "completed":
        return tasks.filter((task) => task.completed)
      default:
        return tasks
    }
  }

  const filteredTasks = getFilteredTasks()
  const activeCount = tasks.filter((task) => !task.completed).length

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1 className="title">Todo List</h1>
          <p className="subtitle">Organize your tasks efficiently</p>
        </header>

        <TaskForm onAddTask={addTask} />

        <div className="stats">
          <span className="stat-item">
            Total: <strong>{tasks.length}</strong>
          </span>
          <span className="stat-item">
            Active: <strong>{activeCount}</strong>
          </span>
          <span className="stat-item">
            Completed: <strong>{tasks.length - activeCount}</strong>
          </span>
        </div>

        <FilterButtons currentFilter={filter} onFilterChange={setFilter} />

        <TaskList tasks={filteredTasks} onToggleTask={toggleTask} onDeleteTask={deleteTask} />

        {filteredTasks.length === 0 && (
          <div className="empty-state">
            <p>
              {filter === "active" && "No active tasks"}
              {filter === "completed" && "No completed tasks"}
              {filter === "all" && "No tasks yet. Add one above!"}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
