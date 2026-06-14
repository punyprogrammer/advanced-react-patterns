import { Moon, Sun } from "lucide-react";
import { Theme, useTheme } from "./ThemeProvider";
import { Button } from "./ui/Button";

export function ThemeToggle(){
   const {theme,setTheme} = useTheme()
    return (<Button
    variant={'ghost'}
    className="justify-start p-2"
    onClick={()=>setTheme(theme ===Theme.Dark?Theme.Light:Theme.Dark)}
    >
        {theme === Theme.Dark?<>
        <Sun className="w-6 h-6"/>
        Light Mode
        </>:<>
        <Moon className="w-6 h-6"/>
        Dark Mode
        </>}

    </Button>)
}