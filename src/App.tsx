import { NavLink, Route, Routes } from "react-router-dom";
import NationalIdGeneratorPage from "./pages/NationalIdGeneratorPage.tsx";
import PasswordGeneratorPage from "./pages/PasswordGeneratorPage.tsx";

const navClass = ({ isActive }: { isActive: boolean }) =>
  `px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
    isActive
      ? "bg-indigo-600 text-white"
      : "text-slate-700 hover:bg-slate-200"
  }`;

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-200">
      <header className="bg-white/90 border-b border-slate-200 shadow-sm sticky top-0 z-10 shrink-0">
        <nav className="max-w-2xl mx-auto flex items-center justify-center gap-2 px-4 py-3">
          <NavLink to="/" end className={navClass}>
            密碼產生器
          </NavLink>
          <NavLink to="/national-id" className={navClass}>
            身分證字號產生器
          </NavLink>
        </nav>
      </header>
      <main className="flex-1 flex items-center justify-center p-4">
        <Routes>
          <Route path="/" element={<PasswordGeneratorPage />} />
          <Route path="/national-id" element={<NationalIdGeneratorPage />} />
        </Routes>
      </main>
    </div>
  );
}
