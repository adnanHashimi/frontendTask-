import { useState } from "react";
import { FaEdit, FaTrash, FaCheck, FaTimes } from "react-icons/fa";
import TaskForm from "./TaskForm";
import { toast } from "react-hot-toast";

const TaskItem = ({ task, onEdit, onDelete, onToggle }) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleEdit = async (updatedTask) => {
    const success = await onEdit(task._id, updatedTask);
    if (success) {
      setIsEditing(false);
      toast.success("Task updated successfully");
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      const success = await onDelete(task._id);
      if (success) {
        toast.success("Task deleted successfully");
      }
    }
  };

  const handleToggle = async () => {
    const success = await onToggle(task._id);
    if (success) {
      toast.success(
        `Task marked as ${task.status === "pending" ? "completed" : "pending"}`
      );
    }
  };

  return (
    <li className="p-4 bg-white rounded-lg shadow mb-2">
      {isEditing ? (
        <TaskForm
          task={task}
          onSubmit={handleEdit}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <div>
          <div className="flex justify-between items-start">
            <div>
              <h3
                className={`font-medium ${
                  task.status === "completed"
                    ? "line-through text-gray-500"
                    : "text-gray-900"
                }`}
              >
                {task.title}
              </h3>
              {task.description && (
                <p className="text-sm text-gray-600 mt-1">{task.description}</p>
              )}
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setIsEditing(true)}
                className="text-blue-500 hover:text-blue-700"
                aria-label="Edit"
              >
                <FaEdit />
              </button>
              <button
                onClick={handleDelete}
                className="text-red-500 hover:text-red-700"
                aria-label="Delete"
              >
                <FaTrash />
              </button>
              <button
                onClick={handleToggle}
                className={
                  task.status === "pending"
                    ? "text-green-500 hover:text-green-700"
                    : "text-yellow-500 hover:text-yellow-700"
                }
                aria-label={
                  task.status === "pending"
                    ? "Mark as completed"
                    : "Mark as pending"
                }
              >
                {task.status === "pending" ? <FaCheck /> : <FaTimes />}
              </button>
            </div>
          </div>
          <div className="mt-2 text-xs text-gray-500">
            Created: {new Date(task.createdAt).toLocaleString()}
          </div>
        </div>
      )}
    </li>
  );
};

export default TaskItem;
