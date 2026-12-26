
function TodoItem({ task, onToggle, onDelete, onEdit }) {
  return (
    <div className="todo-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />

      <span className={task.completed ? "completed" : ""}>
        {task.text}
      </span>

      <div className="item-buttons">
        <button onClick={() => onEdit(task)}>
          Edit
        </button>

        <button onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
