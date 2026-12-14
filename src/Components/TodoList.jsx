
import TodoListItem from "./TodoListItem";

export default function TodoList({
    todos,
    onDelete,
    ontoggle,
    onEdit
}) {
    return (
        <ul className="space-y-3">

            {todos.length === 0 ? (

                <li className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] py-12 text-center">

                    <div className="mb-3 text-4xl">
                        ✨
                    </div>

                    <p className="font-medium text-gray-300">
                        All clear!
                    </p>

                    <p className="mt-2 text-sm text-gray-500">
                        Add your first task and get started.
                    </p>

                </li>

            ) : (

                todos.map((todo) => (
                    <TodoListItem
                        todo={todo}
                        key={todo.id}
                        onDelete={onDelete}
                        ontoggle={ontoggle}
                        onEdit={onEdit}
                    />
                ))

            )}

        </ul>
    );
}
