
function NoteCard({ note, onEdit, onDelete }) {
  return (
    <div className="note-card">
      <h3>{note.title}</h3>

      <p>{note.content}</p>

      <span className="note-category">
        {note.category}
      </span>

      <div className="item-buttons">
        <button onClick={() => onEdit(note)}>
          Edit
        </button>

        <button onClick={() => onDelete(note.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default NoteCard;
