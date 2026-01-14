import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-green-900 text-white p-6">
      <h1 className="text-xl font-bold mb-6">Warung Es Teh</h1>

      <nav className="flex flex-col gap-3">
        <NavLink to="/" className="hover:bg-green-700 p-2 rounded">
          Kasir
        </NavLink>

        <NavLink to="/menu" className="hover:bg-green-700 p-2 rounded">
          Kelola Menu
        </NavLink>

        <NavLink to="/harga" className="hover:bg-green-700 p-2 rounded">
          Daftar Harga
        </NavLink>

        <NavLink to="/laporan" className="hover:bg-green-700 p-2 rounded">
          Laporan Penjualan
        </NavLink>
      </nav>
    </aside>
  );
}
