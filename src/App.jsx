import { useEffect, useState } from "react";
import { applyTheme, darkTheme, lightTheme } from "./themes";

export default function App() {
  const [theme, setTheme] = useState("");

  useEffect(() => {
    applyTheme(
      theme === "light" ? lightTheme : theme === "dark" ? darkTheme : ""
    );
  }, [theme]);

  return (
    <div className="min-h-screen min-w-screen bg-background text-text p-6">
      <h1 className="text-3xl font-bold text-primary">
        Dynamic Theme with Tailwind v4
      </h1>

      <p className="mt-4 text-secondary">This works without PostCSS hacks 🚀</p>

      <div className="mt-6 flex gap-4">
        <button
          className="bg-primary text-white px-4 py-2 rounded"
          onClick={() => setTheme("light")}
        >
          Light
        </button>

        <button
          className="bg-secondary text-white px-4 py-2 rounded"
          onClick={() => setTheme("dark")}
        >
          Dark
        </button>
      </div>
    </div>
  );
}
