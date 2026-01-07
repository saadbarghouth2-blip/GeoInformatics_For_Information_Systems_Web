import ThemeToggle from "./ThemeToggle";

export default function Navbar({ theme, setTheme }) {
  return (
    <nav className="flex justify-between items-center p-4 bg-gray-100 dark:bg-gray-800 transition-colors duration-500">
      <h1 className="text-xl font-bold">My Website</h1>
      <ThemeToggle theme={theme} setTheme={setTheme} />
    </nav>
  );
}
