export type MenuItem = {
  id: number;
  nama: string;
  harga: number;
};

export const defaultMenu: MenuItem[] = [
  { id: 1,  nama: "Es Teh Manis",        harga: 3000 },
  { id: 2,  nama: "Es Lemon Tea",       harga: 6000 },
  { id: 3,  nama: "Es Lemongrass",       harga: 6000 },
  { id: 4,  nama: "Milk Tea",            harga: 6000 },
  { id: 5,  nama: "Susu Fanta",          harga: 6000 },
  { id: 6,  nama: "Salad Buah",          harga: 17000 },
  { id: 7,  nama: "Salad Sayur",         harga: 17000 },
  { id: 8,  nama: "Puding Buah",         harga: 5000 },
  { id: 9,  nama: "Puding Buah Besar",   harga: 35000 },
  { id: 10, nama: "Siomay",              harga: 5000 },
  { id: 11, nama: "Siomay Telur",        harga: 7000 },
];

export const getMenuList = (): MenuItem[] => {
  const tambahan = JSON.parse(
    localStorage.getItem("menuTambahan") || "[]"
  );

  return [...defaultMenu, ...tambahan];
};

export const simpanMenuTambahan = (menu: MenuItem[]) => {
  localStorage.setItem(
    "menuTambahan",
    JSON.stringify(menu)
  );
};