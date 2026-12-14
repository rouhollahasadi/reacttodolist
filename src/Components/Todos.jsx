import TodoList from "./TodoList";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
export default function Todos() {
    const [todos, setTodos] = useState([
        { id: uuidv4(), title: "Task 1 for doing", status: false },
        { id: uuidv4(), title: "Task 2 for doing", status: true },
        { id: uuidv4(), title: "Task 3 for doing", status: true },
    ]);
    const [newTodoTitle, setNewTodoTitle] = useState("");
    // Add Todo
    const handleEnter = (event) => {
        if (event.key === "Enter" && newTodoTitle.trim() !== "") {
            setTodos((prevTodos) => [
                ...prevTodos,
                {
                    id: uuidv4(),
                    title: newTodoTitle.trim(),
                    status: false,
                },
            ]);
            setNewTodoTitle("");
        }
    };
    // Delete Todo
    const deleteTodo = (id) => {
        setTodos((prevTodos) =>
            prevTodos.filter((todo) => todo.id !== id)
        );
    };
    // Toggle Todo Status
    const toggleTodoStatus = (id) => {
        setTodos((prevTodos) =>
            prevTodos.map((todo) =>
                todo.id === id
                    ? { ...todo, status: !todo.status }
                    : todo
            )
        );
    };
    // Edit Todo
    const editTodo = (id, newTitle) => {
        setTodos((prevTodos) =>
            prevTodos.map((todo) =>
                todo.id === id
                    ? { ...todo, title: newTitle }
                    : todo
            )
        );
    };
    const completedTodos = todos.filter(
        (todo) => todo.status
    ).length;
    const remainingTodos = todos.length - completedTodos;
    return (
        <div className="relative min-h-screen overflow-hidden bg-[#090817] px-4 py-12 text-white sm:px-6">
            {/* Background Effects */}
            <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-purple-700/30 blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-pink-600/20 blur-[120px]" />
            <div className="pointer-events-none absolute right-1/4 top-1/3 h-72 w-72 rounded-full bg-indigo-600/20 blur-[120px]" />
            {/* Main Container */}
            <div className="relative mx-auto max-w-2xl">
                {/* Header */}
                <header className="mb-10 text-center">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-purple-400" />
                        Your Personal Workspace
                    </div>
                    <h1 className="mb-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
                        My{" "}
                        <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
                            Tasks
                        </span>
                    </h1>
                    <p className="text-sm text-gray-400 sm:text-base">
                        Organize your day. Focus on what matters.
                    </p>
                </header>
                {/* Dashboard Card */}
                <main className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-purple-950/30 backdrop-blur-2xl sm:p-8">
                    {/* Stats */}
                    <div className="mb-8 grid grid-cols-3 gap-3">
                        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                            <p className="mb-2 text-xs text-gray-400 sm:text-sm">
                                Total Tasks
                            </p>
                            <h2 className="text-2xl font-bold sm:text-3xl">
                                {todos.length}
                            </h2>
                        </div>
                        <div className="rounded-2xl border border-purple-400/20 bg-purple-500/10 p-4">
                            <p className="mb-2 text-xs text-purple-300 sm:text-sm">
                                Completed
                            </p>
                            <h2 className="text-2xl font-bold text-purple-300 sm:text-3xl">
                                {completedTodos}
                            </h2>
                        </div>
                        <div className="rounded-2xl border border-pink-400/20 bg-pink-500/10 p-4">
                            <p className="mb-2 text-xs text-pink-300 sm:text-sm">
                                Remaining
                            </p>
                            <h2 className="text-2xl font-bold text-pink-300 sm:text-3xl">
                                {remainingTodos}
                            </h2>
                        </div>
                    </div>
                    {/* Progress */}
                    <div className="mb-8">
                        <div className="mb-3 flex items-center justify-between text-sm">
                            <span className="text-gray-400">
                                Overall Progress
                            </span>
                            <span className="font-semibold text-purple-300">
                                {todos.length
                                    ? Math.round((completedTodos / todos.length) * 100)
                                    : 0}%
                            </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-white/10">
                            <div
                                className="h-full rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-400 transition-all duration-500"
                                style={{
                                    width: `${todos.length
                                        ? (completedTodos / todos.length) * 100
                                        : 0}%`
                                }}
                            />
                        </div>
                    </div>
                    {/* Add Todo */}
                    <div className="mb-8">
                        <label className="mb-3 block text-sm font-semibold text-gray-300">
                            Add a new task
                        </label>
                        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-black/20 p-2 transition-all focus-within:border-purple-400/60 focus-within:ring-2 focus-within:ring-purple-500/20">
                            <span className="pl-2 text-2xl text-purple-400">
                                +
                            </span>
                            <input
                                type="text"
                                value={newTodoTitle}
                                onChange={(e) => setNewTodoTitle(e.target.value)}
                                onKeyDown={handleEnter}
                                placeholder="What needs to be done today?"
                                className="min-w-0 flex-1 bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-500"
                            />
                            <span className="hidden rounded-lg bg-white/5 px-3 py-2 text-xs text-gray-500 sm:block">
                                Enter ↵
                            </span>
                        </div>
                    </div>
                    {/* Todo List Header */}
                    <div className="mb-4 flex items-center justify-between">
                        <h3 className="text-lg font-bold">
                            Your Tasks
                        </h3>
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-400">
                            {todos.length} Tasks
                        </span>
                    </div>
                    {/* Todo List */}
                    <TodoList
                        todos={todos}
                        onDelete={deleteTodo}
                        ontoggle={toggleTodoStatus}
                        onEdit={editTodo}
                    />
                    {/* Footer */}
                    <div className="mt-8 border-t border-white/10 pt-5 text-center">
                        <p className="text-xs text-gray-500">
                            Made with focus and creativity{" "}
                            <a
                                href="https://www.linkedin.com/in/rouhollahasadi/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-purple-400 hover:text-pink-400 transition-colors"
                            >
                                @LinkedIn
                            </a>
                        </p>
                    </div>
                </main>
            </div>
        </div>
    );
}
