
import { useState } from "react";
import DeleteIcons from "./Icons/DeleteIcons";
import EditIcon from "./Icons/EditIcon";

export default function TodoListItem({
    todo,
    onDelete,
    ontoggle,
    onEdit
}) {
    const [editMode, setEditMode] = useState(false);
    const [editTitle, setEditTitle] = useState(todo.title);

    // Enter Edit Mode
    const handleMode = () => {
        setEditTitle(todo.title);
        setEditMode(true);
    };

    // Cancel Edit
    const handleCancel = () => {
        setEditTitle(todo.title);
        setEditMode(false);
    };

    // Save Edit
    const handleEdit = () => {
        if (!editTitle.trim()) return;

        onEdit(todo.id, editTitle.trim());
        setEditMode(false);
    };

    // Keyboard Events
    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleEdit();
        }

        if (e.key === "Escape") {
            handleCancel();
        }
    };

    return (
        <li
            className={`
                group relative flex items-center justify-between gap-3
                rounded-2xl border p-4 transition-all duration-300
                ${todo.status
                    ? "border-purple-400/10 bg-purple-500/[0.05]"
                    : "border-white/10 bg-white/[0.04] hover:border-purple-400/30 hover:bg-white/[0.08] hover:shadow-lg hover:shadow-purple-950/20"
                }
            `}
        >

            {editMode ? (

                // Edit Mode
                <div className="flex w-full items-center gap-2">

                    <input
                        type="text"
                        autoFocus
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="min-w-0 flex-1 rounded-xl border border-purple-400/40 bg-black/30 px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-gray-500 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20"
                        placeholder="Edit your task..."
                    />

                    <button
                        type="button"
                        onClick={handleEdit}
                        title="Save"
                        className="rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 p-3 text-white shadow-lg shadow-purple-900/30 transition-all hover:scale-105 hover:brightness-110"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5 13l4 4L19 7"
                            />
                        </svg>
                    </button>

                    <button
                        type="button"
                        onClick={handleCancel}
                        title="Cancel"
                        className="rounded-xl border border-white/10 bg-white/5 p-3 text-gray-400 transition-all hover:bg-red-500/10 hover:text-red-400"
                    >
                        <DeleteIcons />
                    </button>

                </div>

            ) : (

                // Normal Mode
                <>
                    <div className="flex min-w-0 flex-1 items-center gap-3">

                        {/* Custom Checkbox */}
                        <input
                            type="checkbox"
                            checked={!!todo.status}
                            onChange={() => ontoggle(todo.id)}
                            className="h-5 w-5 shrink-0 cursor-pointer appearance-none rounded-md border border-gray-500 bg-white/5 transition-all checked:border-purple-500 checked:bg-purple-500 checked:bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 16 16%22 fill=%22none%22 stroke=%22white%22 stroke-width=%223%22%3E%3Cpath d=%22M3 8l3 3 7-7%22/%3E%3C/svg%3E')] checked:bg-center checked:bg-no-repeat checked:bg-contain focus:ring-2 focus:ring-purple-500/30"
                        />

                        {/* Todo Title */}
                        <p
                            className={`
                                min-w-0 break-words text-sm font-medium transition-all duration-300
                                ${todo.status
                                    ? "text-gray-500 line-through"
                                    : "text-gray-200"
                                }
                            `}
                        >
                            {todo.title}
                        </p>

                        {todo.status && (
                            <span className="hidden shrink-0 rounded-full bg-purple-500/10 px-2 py-1 text-[10px] font-semibold text-purple-300 sm:inline-block">
                                DONE
                            </span>
                        )}

                    </div>

                    {/* Actions */}
                    <div className="flex shrink-0 items-center gap-1">

                        <button
                            type="button"
                            onClick={handleMode}
                            title="Edit task"
                            aria-label="Edit task"
                            className="rounded-xl p-2 text-gray-500 transition-all hover:bg-purple-500/10 hover:text-purple-400"
                        >
                            <EditIcon />
                        </button>

                        <button
                            type="button"
                            onClick={() => onDelete(todo.id)}
                            title="Delete task"
                            aria-label="Delete task"
                            className="rounded-xl p-2 text-gray-500 transition-all hover:bg-red-500/10 hover:text-red-400"
                        >
                            <DeleteIcons />
                        </button>

                    </div>
                </>

            )}

        </li>
    );
}
