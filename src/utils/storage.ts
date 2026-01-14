import type { MenuItem } from "../data/menu";


const MENU_KEY = "MENU_CUSTOM";
const TRANSAKSI_KEY = "TRANSAKSI";

export type Transaksi = {
  id: number;
  tanggal: string;
  items: any[];
  total: number;
};

export const getMenu = (): MenuItem[] => {
  const data = localStorage.getItem(MENU_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveMenu = (menu: MenuItem[]): void => {
  localStorage.setItem(MENU_KEY, JSON.stringify(menu));
};

export const getTransaksi = (): Transaksi[] => {
  const data = localStorage.getItem(TRANSAKSI_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveTransaksi = (transaksi: Transaksi[]): void => {
  localStorage.setItem(
    TRANSAKSI_KEY,
    JSON.stringify(transaksi)
  );
};
