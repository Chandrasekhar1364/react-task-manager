// import React, { useRef, useState } from 'react';


// export default function TaskInput({ onAdd }) {
// const [text, setText] = useState('');
// const inputRef = useRef(null);


// function submit(e) {
// e.preventDefault();
// const ok = onAdd(text);
// if (ok) {
// setText('');
// inputRef.current?.focus();
// } else {
// // simple validation feedback
// inputRef.current?.classList.add('input-error');
// setTimeout(() => inputRef.current?.classList.remove('input-error'), 500);
// }
// }


// return (
// <form className="task-input" onSubmit={submit} noValidate>
// <input
// ref={inputRef}
// className="text"
// value={text}
// onChange={e => setText(e.target.value)}
// placeholder="Add a new task"
// aria-label="Task description"
// />
// <button type="submit" className="add-btn">Add</button>
// </form>
// );
// }
import React, { useRef, useState } from 'react';

export default function TaskInput({ onAdd }) {
  const [text, setText] = useState('');
  const [category, setCategory] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  function submit(e) {
    e.preventDefault();
    const result = onAdd(text, category, dueDate);
    if (result.ok) {
      setText('');
      setCategory('');
      setDueDate('');
      setError('');
      inputRef.current?.focus();
    } else {
      setError(result.msg);
    }
  }

  return (
    <form className="task-input" onSubmit={submit} noValidate>
      <input
        ref={inputRef}
        className="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Task description"
      />
      <input
        className="category"
        value={category}
        onChange={e => setCategory(e.target.value)}
        placeholder="Category"
      />
      <input
        className="due"
        type="date"
        value={dueDate}
        onChange={e => setDueDate(e.target.value)}
      />
      <button type="submit" className="add-btn">
        Add
      </button>
      {error && <div className="error">{error}</div>}
    </form>
  );
}
