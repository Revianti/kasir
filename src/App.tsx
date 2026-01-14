import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import Kasir from "./pages/Kasir";
import KelolaMenu from "./pages/KelolaMenu";
import DaftarHarga from "./pages/DaftarHarga";
import Laporan from "./pages/Laporan";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Kasir />} />
          <Route path="/menu" element={<KelolaMenu />} />
          <Route path="/harga" element={<DaftarHarga />} />
          <Route path="/laporan" element={<Laporan />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
