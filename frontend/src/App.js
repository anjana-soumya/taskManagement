import "./App.css";
import TasksPage from "./pages/TaskPages";
import { TaskProvider } from "./context/TaskContext";

const App = () => (
  <div className="app-shell">
    <div className="gradient-blob gradient-blob--one" />
    <div className="gradient-blob gradient-blob--two" />
    <div className="gradient-blob gradient-blob--three" />
    <TaskProvider>
      <TasksPage />
    </TaskProvider>
  </div>
);

export default App;
