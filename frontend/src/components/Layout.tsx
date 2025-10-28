import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="flex flex-col">
      <header className="bg-[#f7146b] text-white p-4 flex justify-center">
        <div>
          <h1 className="text-xl font-bold">Checkpoint :  frontend</h1>
          <h2 className="text-sm text-center">Countries</h2>
        </div>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
