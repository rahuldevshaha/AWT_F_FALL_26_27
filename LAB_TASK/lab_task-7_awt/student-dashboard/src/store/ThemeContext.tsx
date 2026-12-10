import { createContext, useState } from "react"
import type { ReactNode } from "react"

interface ThemeContextData {
    theme: string,
    toggleTheme: () => void
}

export const ThemeContext = createContext<ThemeContextData>({
    theme: "light",
    toggleTheme: () => {}
})

interface ThemeProviderProps {
    children: ReactNode
}

export default function ThemeProvider({ children }: ThemeProviderProps) {

    let [theme, setTheme] = useState<string>("light")

    function toggleTheme() {
        if (theme === "light") {
            setTheme("dark")
        }
        else {
            setTheme("light")
        }
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}