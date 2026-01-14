import { useEffect, useState } from "react";
import { rupiah } from "../utils/format";
import { getTransaksi } from "../utils/storage";

type Item = {
  id: number;
  nama: string;
  harga: number;
  qty: number;
};

type Transaksi = {
  id: number;
  tanggal: string;
  items: Item[];
  total: number;
};

export default function Laporan() {
  const [transaksi, setTransaksi] = useState<Transaksi[]>([]);
  const [filterTanggal, setFilterTanggal] = useState<string>("");

  useEffect(() => {
    setTransaksi(getTransaksi());
  }, []);

  const transaksiTersaring = filterTanggal
    ? transaksi.filter(t =>
        t.tanggal.startsWith(filterTanggal)
      )
    : transaksi;

  const totalTransaksi = transaksiTersaring.length;

  const totalPendapatan = transaksiTersaring.reduce(
    (sum, t) => sum + t.total,
    0
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold">
          Laporan Penjualan
        </h1>
        <p className="text-gray-500">
          Ringkasan transaksi warung
        </p>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <label className="block mb-2 font-semibold">
          Filter Tanggal
        </label>
        <input
          type="date"
          className="w-full border p-2 rounded"
          value={filterTanggal}
          onChange={e => setFilterTanggal(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-600 text-white p-4 rounded">
          <p className="text-sm">
            Total Transaksi
          </p>
          <p className="text-3xl font-bold">
            {totalTransaksi}
          </p>
        </div>

        <div className="bg-green-600 text-white p-4 rounded">
          <p className="text-sm">
            Total Pendapatan
          </p>
          <p className="text-2xl font-bold">
            {rupiah(totalPendapatan)}
          </p>
        </div>
      </div>

      <div className="bg-white rounded shadow divide-y">
        {transaksiTersaring.length === 0 && (
          <div className="p-4 text-center text-gray-400">
            Tidak ada transaksi
          </div>
        )}

        {transaksiTersaring.map(t => (
          <div key={t.id} className="p-4">
            <div className="flex justify-between mb-2">
              <span className="font-semibold">
                {new Date(t.tanggal).toLocaleString()}
              </span>
              <span className="font-bold">
                {rupiah(t.total)}
              </span>
            </div>

            <div className="text-sm text-gray-600">
              {t.items
                .map(item => `${item.nama} x${item.qty}`)
                .join(", ")}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
