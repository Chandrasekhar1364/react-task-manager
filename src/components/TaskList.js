// import React from 'react';
// import TaskItem from './TaskItem';


// export default function TaskList({ tasks, onDelete, onToggle }) {
// if (!tasks.length) return <div className="empty">No tasks — add one above.</div>;


// return (
// <ul className="task-list">
// {tasks.map(task => (
// <TaskItem key={task.id} task={task} onDelete={() => onDelete(task.id)} onToggle={() => onToggle(task.id)} />
// ))}
// </ul>
// );
// }
// new fix to remove onedit error


import React from 'react';
import TaskItem from './TaskItem';

export default function TaskList({ tasks, onDelete, onToggle, onEdit }) {
  return (
    <ul className="task-list">
      {tasks.map(t => (
        <TaskItem
          key={t.id}
          task={t}
          onDelete={() => onDelete(t.id)}
          onToggle={() => onToggle(t.id)}
          onEdit={(id, newText) => onEdit(id, newText)}  
        />
      ))}
    </ul>
  );
}
