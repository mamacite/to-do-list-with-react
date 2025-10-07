
import { useState } from "react"
import { Plus } from "lucide-react"

function TaskForm({ onAddTask }) {
  const [input, setInput] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim()) {
      onAddTask(input.trim())
      setInput("")
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input"
        placeholder="Add a new task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit" className="add-button" aria-label="Add task">
        <Plus size={20} />
      </button>
    </form>
  )
}

export default TaskForm
