import type { MenuItem } from "../data/menu";
import { rupiah } from "../utils/format";

type CartItem = MenuItem & {
  qty: number;
};

type Props = {
  items: CartItem[];
  total: number;
  id: number;
  tanggal: string;
};

export default function Struk({
  items,
  total,
  id,
  tanggal,
}: Props) {
  const date = new Date(tanggal);

  return (
    <div className="struk print:block hidden">
      <div className="struk-center">
        <div className="struk-title">
          ES TEH RERA
        </div>
        <div className="struk-subtitle">
          Segar dan Menyegarkan
        </div>
      </div>

      <hr className="struk-line" />

      <div className="struk-row">
        <span>Tanggal</span>
        <span>{date.toLocaleDateString("id-ID")}</span>
      </div>

      <div className="struk-row">
        <span>Waktu</span>
        <span>
          {date.toLocaleTimeString("id-ID", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>

      <div className="struk-row">
        <span>ID</span>
        <span>{id}</span>
      </div>

      <hr className="struk-line" />

      <div className="struk-table-head">
        <span>Item</span>
        <span>Qty</span>
        <span>Total</span>
      </div>

      {items.map((i) => (
        <div key={i.id} className="struk-table-row">
          <span className="item-name">
            {i.nama}
          </span>
          <span>{i.qty}</span>
          <span>
            {rupiah(i.harga * i.qty)}
          </span>
        </div>
      ))}

      <hr className="struk-line" />

      <div className="struk-total">
        <span>TOTAL</span>
        <span>{rupiah(total)}</span>
      </div>

      <hr className="struk-line" />

      <div className="struk-center struk-footer">
        Terima kasih sudah membeli
      </div>
    </div>
  );
}
