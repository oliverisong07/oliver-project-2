import React, { useState, useEffect } from 'react';

function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('tasks');
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task.trim() === '') return;
    setTasks([...tasks, { text: task.trim(), completed: false }]);
    setTask('');
  };

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(t => !t.completed));
  };

  return (
    <div className="app">
      <h1>📝 Babcock To‑Do</h1>
      <p className="student">Student: Oliver Isong</p>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter a new task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') addTask(); }}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <ul className="task-list">
        {tasks.length === 0 && <li className="empty">No tasks yet — add one!</li>}
        {tasks.map((t, i) => (
          <li key={i} className={t.completed ? 'completed' : ''}>
            <span onClick={() => toggleTask(i)}>{t.text}</span>
            <div className="actions">
              <button onClick={() => toggleTask(i)} aria-label="toggle">{t.completed ? '↺' : '✓'}</button>
              <button onClick={() => deleteTask(i)} aria-label="delete">❌</button>
            </div>
          </li>
        ))}
      </ul>

      <div className="footer">
        <button onClick={clearCompleted}>Clear completed</button>
        <p>{tasks.filter(t => !t.completed).length} tasks left</p>
      </div>
    </div>
  );
}

export default App;



