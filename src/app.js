// import React, { useEffect, useState } from 'react';
// import TaskInput from './components/TaskInput';
// import TaskList from './components/TaskList';


// const STORAGE_KEY = 'stm_minimal_tasks_v1';
// export default function App() {
// const [tasks, setTasks] = useState([]);
// const [filter, setFilter] = useState('all'); // all | active | completed

// // load
// useEffect(() => {
// try {
// const raw = localStorage.getItem(STORAGE_KEY);
// if (raw) setTasks(JSON.parse(raw));
// } catch (e) {
// console.error('Failed to read tasks from localStorage', e);
// }
// }, []);
// // persist
// useEffect(() => {
// try {
// localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
// } catch (e) {
// console.error('Failed to save tasks to localStorage', e);
// }
// }, [tasks]);
// function addTask(text) {
// const trimmed = text.trim();
// if (!trimmed) return false;
// const newTask = { id: Date.now().toString(), text: trimmed, completed: false };
// setTasks(prev => [newTask, ...prev]);
// return true;
// }


// function deleteTask(id) {
// setTasks(prev => prev.filter(t => t.id !== id));
// }


// function toggleTask(id) {
// setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
// }


// const filtered = tasks.filter(t => {
// if (filter === 'active') return !t.completed;
// if (filter === 'completed') return t.completed;
// return true;
// });
// const activeCount = tasks.filter(t => !t.completed).length;


// return (
// <div className="app-root">
// <div className="container">
// <header className="header">
// <h1>Simple Task Manager</h1>
// </header>


// <main>
// <TaskInput onAdd={addTask} />


// <div className="controls">
// <div className="counter">{activeCount} items left</div>
// <div className="filters">
// <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All</button>
// <button className={filter === 'active' ? 'active' : ''} onClick={() => setFilter('active')}>Active</button>
// <button className={filter === 'completed' ? 'active' : ''} onClick={() => setFilter('completed')}>Completed</button>
// </div>
// </div>


// <TaskList tasks={filtered} onDelete={deleteTask} onToggle={toggleTask} />
// </main>


// <footer className="footer">Built with ❤️ — Minimal Task Manager</footer>
// </div>
// </div>
// );
// }

//2nd 
// import React, { useEffect, useState } from 'react';
// import TaskInput from './components/TaskInput';
// import TaskList from './components/TaskList';

// const STORAGE_KEY = 'stm_minimal_tasks_v2';

// export default function App() {
//   const [tasks, setTasks] = useState([]);
//   const [filter, setFilter] = useState('all');
//   const [theme, setTheme] = useState('light');

//   // load
//   useEffect(() => {
//     try {
//       const raw = localStorage.getItem(STORAGE_KEY);
//       if (raw) setTasks(JSON.parse(raw));
//     } catch (e) {
//       console.error('Failed to read tasks from localStorage', e);
//     }
//   }, []);

//   // persist
//   useEffect(() => {
//     try {
//       localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
//     } catch (e) {
//       console.error('Failed to save tasks to localStorage', e);
//     }
//   }, [tasks]);

//   function addTask(text, category, dueDate) {
//     const trimmed = text.trim();
//     if (!trimmed) return { ok: false, msg: 'Task cannot be empty' };
//     if (trimmed.length > 200) return { ok: false, msg: 'Task text too long' };

//     if (!category.trim()) return { ok: false, msg: 'Category required' };
//     if (!isNaN(category)) return { ok: false, msg: 'Category cannot be numeric' };

//     const today = new Date().setHours(0, 0, 0, 0);
//     const selected = new Date(dueDate).setHours(0, 0, 0, 0);
//     if (selected < today) return { ok: false, msg: 'Due date cannot be in the past' };

//     const newTask = {
//       id: Date.now().toString(),
//       text: trimmed,
//       category,
//       dueDate,
//       completed: false,
//     };
//     setTasks(prev => [newTask, ...prev]);
//     return { ok: true };
//   }

//   function deleteTask(id) {
//     setTasks(prev => prev.filter(t => t.id !== id));
//   }

//   function toggleTask(id) {
//     setTasks(prev => prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
//   }

//   function editTask(id, newText) {
//     setTasks(prev =>
//       prev.map(t => (t.id === id ? { ...t, text: newText } : t))
//     );
//   }

//   const filtered = tasks.filter(t => {
//     if (filter === 'active') return !t.completed;
//     if (filter === 'completed') return t.completed;
//     return true;
//   });

//   const activeCount = tasks.filter(t => !t.completed).length;

//   function toggleTheme() {
//     setTheme(t => (t === 'light' ? 'dark' : 'light'));
//   }

//   return (
//     <div className={`app-root ${theme}`}>
//       <div className="container">
//         <header className="header">
//           <h1>Simple Task Manager</h1>
//           <button className="theme-toggle" onClick={toggleTheme}>
//             {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
//           </button>
//         </header>

//         <main>
//           <TaskInput onAdd={addTask} />

//           <div className="controls">
//             <div className="counter">{activeCount} items left</div>
//             <div className="filters">
//               <button
//                 className={filter === 'all' ? 'active' : ''}
//                 onClick={() => setFilter('all')}
//               >
//                 All
//               </button>
//               <button
//                 className={filter === 'active' ? 'active' : ''}
//                 onClick={() => setFilter('active')}
//               >
//                 Active
//               </button>
//               <button
//                 className={filter === 'completed' ? 'active' : ''}
//                 onClick={() => setFilter('completed')}
//               >
//                 Completed
//               </button>
//             </div>
//           </div>

//           <TaskList
//             tasks={filtered}
//             onDelete={deleteTask}
//             onToggle={toggleTask}
//             onEdit={editTask}
//           />
//         </main>

//         <footer className="footer">
//           Built with ❤️ — Extended Task Manager
//         </footer>
//       </div>
//     </div>
//   );
// }


import React, { useEffect, useState } from 'react';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';

const STORAGE_KEY = 'stm_minimal_tasks_v2';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [theme, setTheme] = useState('light');

  // load
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setTasks(JSON.parse(raw));
    } catch (e) {
      console.error('Failed to read tasks from localStorage', e);
    }
  }, []);

  // persist tasks
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      console.error('Failed to save tasks to localStorage', e);
    }
  }, [tasks]);

  // APPLY THEME CLASS TO ENTIRE BROWSER WINDOW (body)
  useEffect(() => {
    // remove both classes first, then add correct one
    document.body.classList.remove('light', 'dark');
    document.body.classList.add(theme);
    // (optional) persist theme across reloads if you want:
    // localStorage.setItem('stm_theme', theme);
  }, [theme]);

  function addTask(text, category, dueDate) {
    const trimmed = text.trim();
    if (!trimmed) return { ok: false, msg: 'Task cannot be empty' };
    if (trimmed.length > 200) return { ok: false, msg: 'Task text too long' };

    if (!category.trim()) return { ok: false, msg: 'Category required' };
    if (!isNaN(category)) return { ok: false, msg: 'Category cannot be numeric' };

    const today = new Date().setHours(0, 0, 0, 0);
    const selected = new Date(dueDate).setHours(0, 0, 0, 0);
    if (selected < today) return { ok: false, msg: 'Due date cannot be in the past' };

    const newTask = {
      id: Date.now().toString(),
      text: trimmed,
      category,
      dueDate,
      completed: false,
    };
    setTasks(prev => [newTask, ...prev]);
    return { ok: true };
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  function toggleTask(id) {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }

  function editTask(id, newText) {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, text: newText } : t))
    );
  }

  const filtered = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const activeCount = tasks.filter(t => !t.completed).length;

  function toggleTheme() {
    setTheme(t => (t === 'light' ? 'dark' : 'light'));
  }

  return (
    <div className="app-root"> {/* keep this for local app-box styling */}
      <div className="container">
        <header className="header">
          <h1>Simple Task Manager</h1>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
        </header>
<br></br>
        <main>
          <TaskInput onAdd={addTask} />

          <div className="controls">
            <div className="counter">{activeCount} items left</div>
            <div className="filters">
              <button
                className={filter === 'all' ? 'active' : ''}
                onClick={() => setFilter('all')} style={{ color: 'violet' }}
              >
                All
              </button>
              <button
                className={filter === 'active' ? 'active' : ''}
                onClick={() => setFilter('active')}style={{ color: 'violet' }}
              >
                Active
              </button>
              <button
                className={filter === 'completed' ? 'active' : ''}
                onClick={() => setFilter('completed')}style={{ color: 'violet' }}
              >
                Completed
              </button>
            </div>
          </div>

          <TaskList
            tasks={filtered}
            onDelete={deleteTask}
            onToggle={toggleTask}
            onEdit={editTask}
          />
        </main>

        <footer className="footer">
           
        </footer>
      </div>
    </div>
  );
}
