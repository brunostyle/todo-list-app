import { create } from "zustand";
import { persist, createJSONStorage } from 'zustand/middleware';

interface ITask {
    id: string;
    title: string;
    completed: boolean;
}

interface IUseTasks {
    tasks: ITask[];
    addTask: (title: string) => void;
    toggleTask: (id: string) => void;
    removeTask: (id: string) => void;
}

export const useTasks = create<IUseTasks>()(
    persist(
        (set) => ({
            tasks: [],
            addTask: (title: string) => set((state) => ({
                tasks: [...state.tasks, { id: crypto.randomUUID(), title, completed: false }]
            })),
            toggleTask: (id: string) => set((state) => ({
                tasks: state.tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task)
            })),
            removeTask: (id: string) => set((state) => ({
                tasks: state.tasks.filter(task => task.id !== id)
            }))
        }),
        {
            name: 'todo-list-storage',
            storage: createJSONStorage(() => localStorage),
        }
    )
)