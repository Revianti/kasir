import { useEffect, useState } from "react";
import { defaultMenu } from "../data/menu";
import type { MenuItem } from "../data/menu";
import { getMenu, saveMenu } from "../utils/storage";
import { rupiah } from "../utils/format";


export default function KelolaMenu() {
  const [nama, setNama] = useState<string>("");
  const [harga, setHarga] = useState<number | "">("");
  const [menuCustom, setMenuCustom] = useState<MenuItem[]>([]);

  useEffect(() => {
    setMenuCustom(getMenu());
  }, []);

  const tambahMenuBaru = () => {
    if (!nama || harga === "" || harga <= 0) return;

    const menuBaru: MenuItem = {
      id: Date.now(),
      nama,
      harga: Number(harga),
    };

    const updatedMenu = [...menuCustom, menuBaru];
    setMenuCustom(updatedMenu);
    saveMenu(updatedMenu);

    setNama("");
    setHarga("");
  };

  const hapusMenuCustom = (id: number) => {
    const updatedMenu = menuCustom.filter(
      menu => menu.id !== id
    );
    setMenuCustom(updatedMenu);
    saveMenu(updatedMenu);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-bold mb-3">
          Tambah Menu Baru
        </h2>

        <input
          className="w-full border p-2 mb-2"
          placeholder="Nama menu"
          value={nama}
          onChange={e => setNama(e.target.value)}
        />

        <input
          type="number"
          className="w-full border p-2 mb-3"
          placeholder="Harga"
          value={harga}
          onChange={e =>
            setHarga(
              e.target.value === ""
                ? ""
                : Number(e.target.value)
            )
          }
        />

        <button
          onClick={tambahMenuBaru}
          className="w-full bg-green-600 text-white py-2 rounded"
        >
          Simpan Menu
        </button>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-bold mb-3">
          Daftar Menu
        </h2>

        {defaultMenu.map(menu => (
          <div
            key={menu.id}
            className="flex justify-between py-2 border-b"
          >
            <span>{menu.nama}</span>
            <span>{rupiah(menu.harga)}</span>
          </div>
        ))}

        {menuCustom.map(menu => (
          <div
            key={menu.id}
            className="flex justify-between items-center py-2 border-b"
          >
            <div>
              <p>{menu.nama}</p>
              <p className="text-sm text-gray-500">
                {rupiah(menu.harga)}
              </p>
            </div>

            <button
              onClick={() => hapusMenuCustom(menu.id)}
              className="bg-red-600 text-white px-3 py-1 rounded"
            >
              Hapus
            </button>
          </div>
        ))}

        {menuCustom.length === 0 && (
          <p className="text-sm text-gray-400 mt-3">
            Belum ada menu tambahan
          </p>
        )}
      </div>
    </div>
  );
}
