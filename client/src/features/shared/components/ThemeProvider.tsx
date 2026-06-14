import { getItem, setItem } from "@/lib/utils/localStorage";
import React, { createContext, use, useEffect, useState } from "react";

export enum Theme  {
    Light="light",
    Dark="dark",
    System="sytem"

}

type ThemeProviderState = {
    theme:Theme,
    setTheme:(theme:Theme)=>void
}
type ThemeProviderProps = {
    children:React.ReactNode,
    defaultTheme?:Theme,
    storageKey?:string
}
const ThemeContext = createContext<ThemeProviderState>({
    theme:Theme.System,
    setTheme:()=>{}
})

export function ThemeProvider({children,defaultTheme=Theme.System,storageKey="advanced-react-theme"}:ThemeProviderProps){
    const [theme,setTheme] = useState<Theme>(getItem<Theme>(storageKey)??defaultTheme);

    useEffect(()=>{

        const root = window.document.documentElement;
        root.classList.remove(Theme.Light,Theme.Dark);
        if(theme === Theme.System){
            const systemTheme = window.matchMedia("(prefers-color-scheme:dark)").matches?Theme.Dark:Theme.Light;
            root.classList.add(systemTheme)
            setItem(storageKey,systemTheme)
            return;
        }
        setItem(storageKey,theme);
        root.classList.add(theme);

    },[theme])

    return <ThemeContext value={{theme,setTheme}}> 
       {children}
    </ThemeContext>
}
export const useTheme = ()=>{
    const context = use(ThemeContext);
    if(context === undefined){
        throw new Error('useTheme must be used within a THemeProvider')
    }
    return context;
}