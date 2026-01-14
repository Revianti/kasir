import { useState } from "react";
import { defaultMenu } from "../data/menu";
import type { MenuItem } from "../data/menu";
import { getMenu, saveTransaksi } from "../utils/storage";
import { rupiah } from "../utils/format";
import Struk from "../components/Struk";

type CartItem = MenuItem & {
  qty: number;
};

export default function Kasir() {
  const menuList: MenuItem[] = [
    ...defaultMenu,
    ...getMenu(),
  ];

  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [qty, setQty] = useState(1);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [lastTransaksi, setLastTransaksi] = useState<{
    id: number;
    tanggal: string;
  } | null>(null);

  const tambahKeKeranjang = () => {
    if (selectedId === null) return;

    const menu = menuList.find(m => m.id === selectedId);
    if (!menu) return;

    const existing = cart.find(i => i.id === menu.id);

    if (existing) {
      setCart(
        cart.map(i =>
          i.id === menu.id
            ? { ...i, qty: i.qty + qty }
            : i
        )
      );
    } else {
      setCart([...cart, { ...menu, qty }]);
    }

    setQty(1);
    setSelectedId(null);
  };

  const tambahQty = (id: number) => {
    setCart(
      cart.map(i =>
        i.id === id
          ? { ...i, qty: i.qty + 1 }
          : i
      )
    );
  };

  const kurangQty = (id: number) => {
    setCart(
      cart
        .map(i =>
          i.id === id
            ? { ...i, qty: i.qty - 1 }
            : i
        )
        .filter(i => i.qty > 0)
    );
  };

  const total = cart.reduce(
    (sum, i) => sum + i.harga * i.qty,
    0
  );

  const simpanTransaksiKasir = () => {
    if (cart.length === 0) return;

    const transaksi = {
      id: Date.now(),
      tanggal: new Date().toISOString(),
      items: cart,
      total,
    };

    saveTransaksi([
      ...JSON.parse(localStorage.getItem("TRANSAKSI") || "[]"),
      transaksi,
    ]);

    setLastTransaksi({
      id: transaksi.id,
      tanggal: transaksi.tanggal,
    });

    alert("Transaksi tersimpan");
  };

  const cetakStruk = () => {
    if (cart.length === 0) return;
    window.print();
  };

  return (
    <>
      {/* UI KASIR */}
      <div className="space-y-6 print:hidden">
        <div className="bg-white p-4 rounded shadow">
          <select
            className="w-full border p-2 mb-2 rounded"
            value={selectedId ?? ""}
            onChange={e =>
              setSelectedId(
                e.target.value ? Number(e.target.value) : null
              )
            }
          >
            <option value="">Pilih menu</option>
            {menuList.map(menu => (
              <option key={menu.id} value={menu.id}>
                {menu.nama} {rupiah(menu.harga)}
              </option>
            ))}
          </select>

          <input
            type="number"
            min={1}
            className="w-full border p-2 mb-3 rounded"
            value={qty}
            onChange={e => setQty(Number(e.target.value))}
          />

          <button
            onClick={tambahKeKeranjang}
            className="w-full bg-green-600 text-white py-2 rounded"
          >
            + Tambah ke Keranjang
          </button>
        </div>

        <div className="bg-white p-4 rounded shadow">
          {cart.length === 0 && (
            <p className="text-gray-400">
              Keranjang kosong
            </p>
          )}

          {cart.map(item => (
            <div
              key={item.id}
              className="flex justify-between items-center mb-3"
            >
              <div>
                <p>{item.nama}</p>
                <p className="text-sm text-gray-500">
                  {rupiah(item.harga)} x {item.qty}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => kurangQty(item.id)}
                  className="px-3 py-1 bg-red-500 text-white rounded"
                >
                  -
                </button>

                <span>{item.qty}</span>

                <button
                  onClick={() => tambahQty(item.id)}
                  className="px-3 py-1 bg-green-600 text-white rounded"
                >
                  +
                </button>
              </div>
            </div>
          ))}

          <div className="border-t pt-4 font-bold text-lg">
            Total {rupiah(total)}
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">
            <button
              onClick={cetakStruk}
              className="bg-blue-600 text-white py-2 rounded"
            >
              Cetak Struk
            </button>

            <button
              onClick={simpanTransaksiKasir}
              className="bg-green-700 text-white py-2 rounded"
            >
              Simpan Transaksi
            </button>
          </div>
        </div>
      </div>

      {/* STRUK PRINT */}
      {lastTransaksi && (
        <Struk
          items={cart}
          total={total}
          id={lastTransaksi.id}
          tanggal={lastTransaksi.tanggal}
        />
      )}
    </>
  );
}
 