import { Moon, Sun, Monitor } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useAppearance } from '@/hooks/use-appearance';

type ThemeOption = 'light' | 'dark' | 'system';

export function ThemeToggle({ className = '' }: { className?: string }) {
    const { appearance, resolvedAppearance, updateAppearance } = useAppearance();

    const options: { value: ThemeOption; icon: LucideIcon; label: string }[] = [
        { value: 'light', icon: Sun, label: 'Claro' },
        { value: 'dark', icon: Moon, label: 'Oscuro' },
        { value: 'system', icon: Monitor, label: 'Sistema' },
    ];

    const CurrentIcon = resolvedAppearance === 'dark' ? Moon : Sun;

    const cycleTheme = () => {
        const currentIndex = options.findIndex(o => o.value === appearance);
        const nextIndex = (currentIndex + 1) % options.length;
        updateAppearance(options[nextIndex].value);
    };

    return (
        <button
            onClick={cycleTheme}
            className={`flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 transition-all hover:border-blue-600 dark:border-slate-700 dark:bg-slate-800 ${className}`}
            title={`Tema: ${appearance}`}
        >
            <CurrentIcon className="h-4 w-4 text-slate-600 dark:text-slate-300" />
        </button>
    );
}