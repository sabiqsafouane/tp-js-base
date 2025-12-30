import { PRODUCTS } from "./data/products.js";
import { isExpired } from "./utils/date.js";

console.log("=== Tous les produits ===");
PRODUCTS.forEach(p => console.log(p));

console.log("\n=== Noms des produits ===");
PRODUCTS.forEach(p => console.log(p.name));

console.log("\n=== Produits expirés ===");
const expired = PRODUCTS.filter(p => isExpired(p.expiryDate));
console.log(expired);

console.log("\n=== Valeur totale du stock ===");
const total = PRODUCTS.reduce(
  (somme, p) => somme + p.price * p.quantity,
  0
);
console.log(total, "MAD");

console.log("\n=== Produits en promo ===");
const promo = PRODUCTS.filter(p => p.tags.includes("promo"));
console.log(promo.map(p => p.name));

console.log("\n=== Tri par prix croissant ===");
const sorted = [...PRODUCTS].sort((a, b) => a.price - b.price);
console.log(sorted.map(p => p.name));

// ----------- ASYNC / AWAIT -----------
const delay = (ms) => new Promise(res => setTimeout(res, ms));

const addProduct = async (list, newP) => {
  await delay(300);
  const id = Math.max(...list.map(p => p.id)) + 1;
  return [...list, { id, ...newP }];
};

const run = async () => {
  const newList = await addProduct(PRODUCTS, {
    name: "Savon",
    category: "Hygiène",
    price: 5,
    quantity: 10,
    expiryDate: "2026-01-01",
    tags: ["hygiene"]
  });

  console.log("\n=== Après ajout ===");
  console.log("Nombre de produits :", newList.length);
};

run();
