import { defaultMenu } from "../data/menu";
import type { MenuItem } from "../data/menu";
import { getMenu } from "../utils/storage";
import { rupiah } from "../utils/format";


export default function DaftarHarga() {
  const menuList: MenuItem[] = [
    ...defaultMenu,
    ...getMenu(),
  ];

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">
        Daftar Harga
      </h1>

      <div className="bg-white rounded shadow divide-y">
        {menuList.length === 0 && (
          <div className="p-4 text-center text-gray-400">
            Menu belum tersedia
          </div>
        )}

        {menuList.map(menu => (
          <div
            key={menu.id}
            className="flex justify-between p-4"
          >
            <span>{menu.nama}</span>
            <span className="font-semibold">
              {rupiah(menu.harga)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
