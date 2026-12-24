interface ButtonProps {
    children: React.ReactNode,
    variant?: "primary" | "secondary" | "danger",
    type?: "button" | "submit",
    disabled?: boolean,
    className?: string,
    onClick?: () => void,
}

const variantStyles = {
    primary: "border-brand bg-brand text-white hover:border-brand-dark hover:bg-brand-dark dark:border-emerald-600 dark:bg-emerald-700 dark:hover:bg-emerald-600",
    secondary: "border-brand bg-white text-brand hover:bg-brand hover:text-white dark:border-emerald-400 dark:bg-stone-900 dark:text-emerald-300 dark:hover:bg-emerald-700 dark:hover:text-white",
    danger: "border-red-700 bg-white text-red-700 hover:bg-red-700 hover:text-white dark:border-red-400 dark:bg-stone-900 dark:text-red-300 dark:hover:bg-red-700 dark:hover:text-white",
}

export default function Button({ children, variant = "primary", type = "button", disabled = false, className = "", onClick }: ButtonProps) {
    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={`cursor-pointer rounded border px-4 py-2 text-sm font-bold transition-colors active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100 dark:focus-visible:ring-emerald-400 dark:focus-visible:ring-offset-stone-950 ${variantStyles[variant]} ${className}`}
        >
            {children}
        </button>
    )
}