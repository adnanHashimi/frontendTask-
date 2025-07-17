import { useState, useContext, useEffect } from "react";
import { TaskContext } from "../context/TaskContext";
import { AuthContext } from "../context/AuthContext";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import SearchFilter from "../components/SearchFilter";
import { toast } from "react-hot-toast";

const HomePage = () => {
  const {
    tasks,
    loading,
    error,
    filter,
    setFilter,
    addTask,
    editTask,
    removeTask,
    toggleTaskStatus,
    loadTasks,
  } = useContext(TaskContext);
  const { user } = useContext(AuthContext);

  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [dummyTasks, setDummyTasks] = useState([]);

  useEffect(() => {
    const initialDummyTasks = [
      {
        _id: "1",
        title: "Complete project documentation",
        description: "Write detailed documentation for the new feature",
        status: "pending",
        createdAt: new Date().toISOString(),
      },
      {
        _id: "2",
        title: "Review pull requests",
        description: "Check team members PRs and provide feedback",
        status: "pending",
        createdAt: new Date().toISOString(),
      },
      {
        _id: "3",
        title: "Plan weekly meeting",
        description: "Prepare agenda and schedule meeting",
        status: "completed",
        createdAt: new Date().toISOString(),
      },
    ];
    setDummyTasks(initialDummyTasks);
  }, []);

  // useEffect(() => {
  //   if (user) {
  //     setCookie(
  //       "user",
  //       JSON.stringify({
  //         email: user.email,
  //         token: user.token,
  //       }),
  //       { path: "/" }
  //     );
  //   }
  // }, [user, setCookie]);

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const handleAddTask = async (taskData) => {
    const success = await addTask(taskData);
    if (success) {
      setShowForm(false);
      toast.success("Task added successfully");
    }
  };

  const displayTasks = user ? filteredTasks : [...dummyTasks, ...filteredTasks];

  if (loading && user) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
        role="alert"
      >
        <strong className="font-bold">Error: </strong>
        <span className="block sm:inline">{error}</span>
      </div>
    );
  }

  return (
    <div className="min-w-screen min-h-screen bg-gray-50 p-4 ">
      <div className=" mx-auto p-4">
        <h1 className="text-3xl font-bold text-center mb-8">Task Manager</h1>

        {user && (
          <div className="mb-4 text-center text-gray-600">Have nice day</div>
        )}
        <div className="flex justify-between items-center mb-6 mr-10">
          <SearchFilter
            filter={filter}
            setFilter={setFilter}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />

          <div className="mb-6">
            {!showForm ? (
              <button
                onClick={() => setShowForm(true)}
                className="w-full sm:w-auto px-4 py-2 border-2  bg-indigo-600  rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 drop-shadow-sm"
                disabled={!user}
              >
                {user ? "Add New Task" : "Login to Add Tasks"}
              </button>
            ) : (
              <div className=" max-w-1/3 mx-auto  p-4 bg-gray-50 rounded-lg">
                <TaskForm
                  onSubmit={handleAddTask}
                  onCancel={() => setShowForm(false)}
                />
              </div>
            )}
          </div>
        </div>

        {!user && (
          <div className="mb-6 bg-blue-50 p-4 rounded-lg text-blue-800">
            <p>You're viewing demo tasks. Login to manage your own tasks.</p>
          </div>
        )}

        <TaskList
          tasks={displayTasks}
          onEdit={user ? editTask : null}
          onDelete={user ? removeTask : null}
          onToggle={user ? toggleTaskStatus : null}
        />
      </div>
    </div>
  );
};

export default HomePage;
