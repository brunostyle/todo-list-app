import { create } from 'zustand';

type TypeTheme = 'light' | 'dark';

interface ITheme {
    theme: TypeTheme;
    changeTheme: () => void;
}

export const useTheme = create<ITheme>(set => ({
    theme: 'dark',
    changeTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' }))
}))