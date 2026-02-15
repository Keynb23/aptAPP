import { Outlet } from "@tanstack/react-router";
import { Header } from "./components/Header";

export function App() {
  return (
    <div className="min-h-screen bg-falcon-light font-sans text-gray-900">
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
