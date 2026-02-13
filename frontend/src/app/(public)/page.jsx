"use client";

import UnauthorizedCard from "@/components/UnauthorizedCard";
import { useAuth } from "@/context/AuthContext";
import { AddTodos, CompletedTodo, DeletTodo, FetchTodos, UpdateTodo } from "@/lib/api/todo";
import { Check, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function TodosPage() {
  const [form, setForm] = useState({
    title: "",
    description: "",
  });

  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false)
  const [authen, setAuthen] = useState(true)

  const { user } = useAuth()

  const router = useRouter();


  async function fetchTodo() {
    try {
      const res = await FetchTodos();
      console.log(res);
      setTodos(res.todos);
    } catch (error) {
      setAuthen(false)
      console.error(error);
    }
  }
  useEffect(() => {
    async function loadTodo() {
      await fetchTodo();
    }
    loadTodo();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setLoading(true)

    if (editingId) {
      try {
        const res = await UpdateTodo(editingId, form);
        toast.success(res.message);
        fetchTodo();
        setEditingId(null);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false)
      }
    } else {
      try {
        await AddTodos(form);
        fetchTodo();
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false)
      }
    }

    setLoading(false)
    setForm({ title: "", description: "" });
  };

  const handleEdit = (todo) => {
    setForm({
      title: todo.title,
      description: todo.description,
    });
    setEditingId(todo._id);
  };

  const handleDelete = async (id) => {
    try {
      await DeletTodo(id);
      toast.success("todo deleted successfully");
      fetchTodo();
    } catch (error) {
      console.error(error);
    }
  };

  const handleToggleComplete = async (id) => {
    try {
      await CompletedTodo(id);
      fetchTodo();
    } catch (error) {
      console.error(error);
    }
  }

  if (!authen) {
    return <UnauthorizedCard onLogin={() => router.push('/login')} />
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Page Title */}
      <h1 className="text-3xl font-bold mb-6">My Todos</h1>

      {/* Add / Edit Todo */}
      <div className="p-6 rounded-2xl bg-card/70 backdrop-blur-xl border border-soft shadow-md mb-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="title"
            placeholder="Todo title"
            value={form.title}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg bg-transparent border border-soft outline-none focus:ring-2 focus:ring-[rgb(var(--accent))]"
          />

          <textarea
            name="description"
            placeholder="Todo description"
            rows="3"
            value={form.description}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg bg-transparent border border-soft outline-none focus:ring-2 focus:ring-[rgb(var(--accent))]"
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-accent text-white px-6 py-2 rounded-lg"
          >
            {loading ?
              "loading..." :
              `${editingId ? "Update Todo" : "Add Todo"}`
            }
          </button>
        </form>
      </div>
      {/* Todo List */}
      <div className="space-y-4">
        {todos.length === 0 && <p className="opacity-60">No todos yet.</p>}

        {todos.map((todo, idx) => (
          <div
            key={idx}
            className="p-5 rounded-xl bg-card/70 backdrop-blur-xl 
             border border-soft flex justify-between gap-4"
          >
            <div className="flex gap-4">

              <div>
                <button
                  onClick={() => handleToggleComplete(todo._id)}
                  className={`w-9 h-6 relative rounded-md border flex  p-2 items-center justify-center
      transition
      ${todo.completed
                      ? "bg-accent border-accent text-white"
                      : "border-soft"
                    }`}
                >
                  {todo.completed ? <Check /> : <X />}
                </button>
              </div>

              {/* Content */}
              <div>
                <h3
                  className={`text-lg font-semibold ${todo.completed
                    ? "line-through opacity-60"
                    : ""
                    }`}
                >
                  {todo.title}
                </h3>

                <p
                  className={`mt-1 ${todo.completed
                    ? "line-through opacity-50"
                    : "opacity-80"
                    }`}
                >
                  {todo.description}
                </p>

                <div className="text-xs opacity-60 mt-2">
                  Created: {new Date(todo.createdAt).toLocaleString()} <br />
                  Updated: {new Date(todo.updatedAt).toLocaleString()}
                </div>
              </div>

            </div>

            {/* Actions */}
            <div className="flex gap-2 items-start">
              <button
                onClick={() => handleEdit(todo)}
                className="px-3 py-1 rounded-md border border-soft hover:text-accent"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(todo._id)}
                className="px-3 py-1 rounded-md border border-soft text-red-400 hover:border-red-400"
              >
                Delete
              </button>
            </div>

          </div>

        ))}
      </div>
    </div>
  );
}
