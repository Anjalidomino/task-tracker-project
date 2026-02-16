const e = React.createElement;
const useState = React.useState;

/* ================= MAIN APP ================= */
function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  // Add Task
  function addTask() {
    if (newTask.trim() === "") return;

    const task = {
      id: Date.now(),
      name: newTask,
      completed: false
    };

    setTasks([...tasks, task]);
    setNewTask("");
  }

  // Toggle Complete
  function toggleTask(id) {
    const updatedTasks = tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );

    setTasks(updatedTasks);
  }

  // Delete Task
  function deleteTask(id) {
    const filteredTasks = tasks.filter(task => task.id !== id);
    setTasks(filteredTasks);
  }

  // Basic Statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;

  return e("div", { className: "app" },

    e("h1", null, "Task Tracker"),

    // Input Section
    e("div", { className: "input-section" },
      e("input", {
        type: "text",
        value: newTask,
        placeholder: "Enter a task...",
        onChange: (event) => setNewTask(event.target.value)
      }),
      e("button", { onClick: addTask }, "Add")
    ),

    // Task List
    tasks.map(task =>
      e("div", { key: task.id, className: "task" },
        e("span", {
          className: task.completed ? "completed" : "",
          onClick: () => toggleTask(task.id)
        }, task.name),

        e("button", {
          onClick: () => deleteTask(task.id)
        }, "Delete")
      )
    ),

    // Statistics
    e("div", { className: "stats" },
      e("p", null, `Total Tasks: ${totalTasks}`),
      e("p", null, `Completed Tasks: ${completedTasks}`)
    )
  );
}

/* Render App */
ReactDOM.render(
  e(App),
  document.getElementById("root")
);
