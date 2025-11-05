// import React from 'react';


// export default function TaskItem({ task, onDelete, onToggle }) {
// return (
// <li className={`task-item ${task.completed ? 'completed' : ''}`}>
// <label className="left">
// <input type="checkbox" checked={task.completed} onChange={onToggle} />
// <span className="task-text">{task.text}</span>
// </label>
// <button className="del" onClick={onDelete} aria-label={`Delete ${task.text}`}>Delete</button>
// </li>
// );
// }

//2nd
// import React, { useState } from 'react';

// export default function TaskItem({ task, onDelete, onToggle, onEdit }) {
//   const [isEditing, setIsEditing] = useState(false);
//   const [editText, setEditText] = useState(task.text);

//   function handleEditSubmit(e) {
//     e.preventDefault();
//     const trimmed = editText.trim();
//     if (!trimmed || trimmed.length > 200) return;
//     onEdit(task.id, trimmed);
//     setIsEditing(false);
//   }

//   return (
//     <li className={`task-item ${task.completed ? 'completed' : ''}`}>
//       <label className="left">
//         <input
//           type="checkbox"
//           checked={task.completed}
//           onChange={onToggle}
//         />
//         {isEditing ? (
//           <form onSubmit={handleEditSubmit}>
//             <input
//               className="edit-input"
//               value={editText}
//               onChange={e => setEditText(e.target.value)}
//               autoFocus
//             />
//           </form>
//         ) : (
//           <span className="task-text" onDoubleClick={() => setIsEditing(true)}>
//             {task.text}
//           </span>
//         )}
//       </label>

//       <div className="meta">
//         <span className="category-tag">{task.category}</span>
//         <span className="due-date">
//           {new Date(task.dueDate).toLocaleDateString()}
//         </span>
//       </div>

//       <button className="del" onClick={onDelete}>
//         Delete
//       </button>
//     </li>
//   );
// }

import React, { useState } from 'react';

export default function TaskItem({ task, onDelete, onToggle, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  // begin edit: populate input
  function startEdit() {
    setEditText(task.text);
    setIsEditing(true);
  }

  // cancel edit (clear)
  function cancelEdit() {
    setEditText(task.text);
    setIsEditing(false);
  }

  // save edit
  function saveEdit() {
    const trimmed = editText.trim();
    if (!trimmed) {
      // do nothing if empty (you can show a toast or error if you want)
      return;
    }
    if (trimmed.length > 200) {
      // optionally show an error; for safety we ignore the save
      return;
    }
    onEdit(task.id, trimmed);
    setIsEditing(false);
  }

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="left">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={onToggle}
        />

        {isEditing ? (
          <input
            className="edit-input"
            value={editText}
            onChange={e => setEditText(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') saveEdit();
              if (e.key === 'Escape') cancelEdit();
            }}
            autoFocus
          />
        ) : (
          <span className="task-text">{task.text}</span>
        )}
      </div>

      <div className="right">
        {isEditing ? (
          <>
            <button className="icon-btn save" onClick={saveEdit} title="Save">Save</button>
            <button className="icon-btn clear" onClick={cancelEdit} title="Clear">Clear</button>
          </>
        ) : (
          <>
            <button  className="icon-btn edit" onClick={startEdit} title="Edit" style={{ color: 'blue' }}>Edit</button>
            <button className="icon-btn del" onClick={onDelete} title="Delete">Delete</button>
          </>
        )}
      </div>
    </li>
  );
}
