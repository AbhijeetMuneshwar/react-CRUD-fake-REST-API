"use client";

import axios from "axios";
import { useEffect, useState } from "react";

interface TodoItem {
    id: number;
    title: string;
    completed: boolean;
}

export default function Home() {
    const [todos, setTodos] = useState<TodoItem[]>([]);
    const [title, setTitle] = useState("");
    const [editingId, setEditingId] = useState<number | null>(null);

    useEffect(() => {
        axios
            .get<TodoItem[]>("https://jsonplaceholder.typicode.com/todos?_limit=10")
            .then((response) => setTodos(response.data));
    }, []);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        if (!title.trim()) return;

        if (editingId !== null) {
            try {
                const response = await axios.put<TodoItem>(
                    `https://jsonplaceholder.typicode.com/todos/${editingId}`,
                    {
                        id: editingId,
                        title: title.trim(),
                        completed: false,
                    }
                );

                setTodos((currentTodos) =>
                    currentTodos.map((todo) => (todo.id === editingId ? response.data : todo))
                );
                setEditingId(null);
            } catch (error) {
                console.error("Update failed", error);
            }
        } else {
            try {
                const response = await axios.post<TodoItem>(
                    "https://jsonplaceholder.typicode.com/todos",
                    {
                        title: title.trim(),
                        completed: false,
                    }
                );

                setTodos((currentTodos) => [response.data, ...currentTodos]);
            } catch (error) {
                console.error("Create failed", error);
            }
        }

        setTitle("");
    };

    const handleEdit = (todo: TodoItem) => {
        setEditingId(todo.id);
        setTitle(todo.title);
    };

    const handleDelete = async (id: number) => {
        try {
            await axios.delete(`https://jsonplaceholder.typicode.com/todos/${id}`);
            setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
            if (editingId === id) {
                setEditingId(null);
                setTitle("");
            }
        } catch (error) {
            console.error("Delete failed", error);
        }
    };

    const toggleComplete = async (todo: TodoItem) => {
        try {
            const response = await axios.patch<TodoItem>(
                `https://jsonplaceholder.typicode.com/todos/${todo.id}`,
                { completed: !todo.completed }
            );

            setTodos((currentTodos) =>
                currentTodos.map((item) => (item.id === todo.id ? response.data : item))
            );
        } catch (error) {
            console.error("Toggle failed", error);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
            <div className="mx-auto max-w-6xl rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl shadow-black/30 backdrop-blur">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <h1 className="text-3xl font-semibold">CRUD Dashboard</h1>
                        <p className="mt-2 text-slate-300">
                            Create, update, and remove tasks using JSONPlaceholder.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3 md:w-auto md:flex-row">
                        <input
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                            placeholder="Enter a task"
                            className="w-full rounded-xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none focus:border-indigo-400 md:min-w-72"
                        />
                        <button
                            type="submit"
                            className="rounded-xl bg-indigo-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400"
                        >
                            {editingId !== null ? "Update" : "Add"}
                        </button>
                    </form>
                </div>

                <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
                    <table className="min-w-full divide-y divide-white/10 text-left text-sm">
                        <thead className="bg-slate-900/80">
                            <tr>
                                <th className="px-4 py-3 font-semibold">Task</th>
                                <th className="px-4 py-3 font-semibold">Status</th>
                                <th className="px-4 py-3 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10 bg-slate-900/60">
                            {todos.length === 0 ? (
                                <tr>
                                    <td colSpan={3} className="px-4 py-6 text-center text-slate-400">
                                        No tasks yet. Add your first one above.
                                    </td>
                                </tr>
                            ) : (
                                todos.map((todo) => (
                                    <tr key={todo.id}>
                                        <td className="px-4 py-3 text-white">{todo.title}</td>
                                        <td className="px-4 py-3">
                                            <button
                                                onClick={() => toggleComplete(todo)}
                                                className={`rounded-full px-2.5 py-1 text-xs font-medium ${todo.completed
                                                        ? "bg-emerald-500/20 text-emerald-300"
                                                        : "bg-amber-500/20 text-amber-300"
                                                    }`}
                                            >
                                                {todo.completed ? "Completed" : "Pending"}
                                            </button>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => handleEdit(todo)}
                                                    className="rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-white/10"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(todo.id)}
                                                    className="rounded-lg bg-rose-500/80 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-rose-500"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}