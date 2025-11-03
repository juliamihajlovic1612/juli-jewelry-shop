\
"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export type CollectionKey =
  | "Essentials"
  | "Personalisiert"
  | "Bling"
  | "Extrem"
  | "Mixed Metal"
  | "Stack"
  | "Pearl"
  | "Color";

type ProductT = {
  id: string;
  name: string;
  priceRSD: number;
  img: string;
  materials?: string[];
  collection: CollectionKey;
};

const COLLECTIONS: { key: CollectionKey; title: string; img: string }[] = [
  { key: "Essentials", title: "Essentials", img: "https://images.unsplash.com/photo-1617038260897-3de8a3e7f2e8" },
  { key: "Personalisiert", title: "Personalisiert", img: "https://images.unsplash.com/photo-1605022600303-8f2d9f4f20a3" },
  { key: "Bling", title: "Bling", img: "https://images.unsplash.com/photo-1543294001-f7cd5d7fb516" },
  { key: "Extrem", title: "Extrem", img: "https://images.unsplash.com/photo-1511379938547-c1f69419868d" },
  { key: "Mixed Metal", title: "Mixed Metal Collection", img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c49" },
  { key: "Stack", title: "Stack Collection", img: "https://images.unsplash.com/photo-1597030283210-5c7f2d9965e6" },
  { key: "Pearl", title: "Pearl Edition", img: "https://images.unsplash.com/photo-1617038260747-9c6c3a6b3a9f" },
  { key: "Color", title: "Color Edition", img: "https://images.unsplash.com/photo-1600181954767-5c2f1f4ad5c4" },
];

const DEFAULT_PRODUCTS: ProductT[] = [
  {
    id: "ess-001",
    name: "Snake Chain Necklace",
    priceRSD: 7990,
    img: "https://images.unsplash.com/photo-1615800002477-5f9ad4dbfe3d",
    materials: ["stainless steel", "gold-plated"],
    collection: "Essentials",
  },
  {
    id: "ess-002",
    name: "Hoop Earrings",
    priceRSD: 4490,
    img: "https://images.unsplash.com/photo-1617038260897-3de8a3e7f2e8",
    materials: ["stainless steel"],
    collection: "Essentials",
  },
  {
    id: "ess-003",
    name: "Minimal Ring",
    priceRSD: 3490,
    img: "https://images.unsplash.com/photo-1617038260747-9c6c3a6b3a9f",
    materials: ["hypoallergenic"],
    collection: "Essentials",
  },
];

const CURRENCY = new Intl.NumberFormat("sr-RS", { style: "currency", currency: "RSD" });
const LS_KEY = "jj_products";

function loadProducts(): ProductT[] {
  try {
    const raw = typeof window !== "undefined" ? localStorage.getItem(LS_KEY) : null;
    return raw ? (JSON.parse(raw) as ProductT[]) : DEFAULT_PRODUCTS;
  } catch {
    return DEFAULT_PRODUCTS;
  }
}

function saveProducts(list: ProductT[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem(LS_KEY, JSON.stringify(list));
  }
}

const ProductCard: React.FC<{ p: ProductT; onEdit: (p: ProductT) => void; onDelete: (id: string) => void }> = ({ p, onEdit, onDelete }) => (
  <Card className="rounded-2xl shadow-lg p-4 flex flex-col items-center text-center hover:shadow-xl transition">
    <img src={p.img} alt={p.name} className="w-full h-60 object-cover rounded-xl mb-4" />
    <CardContent>
      <h2 className="text-lg font-semibold mb-1">{p.name}</h2>
      <p className="text-sm text-gray-500 mb-1">{p.collection}</p>
      <p className="text-lg font-medium mb-4">{CURRENCY.format(p.priceRSD)}</p>
      <div className="flex gap-2 justify-center">
        <Button className="rounded-2xl px-4 py-2 text-sm">Add to Cart</Button>
        <Button className="rounded-2xl px-4 py-2 text-sm" variant="outline" onClick={() => onEdit(p)}>Edit</Button>
        <Button className="rounded-2xl px-4 py-2 text-sm" variant="outline" onClick={() => onDelete(p.id)}>Delete</Button>
      </div>
    </CardContent>
  </Card>
);

const CollectionCard = ({ title, img }: { title: string; img: string }) => (
  <Card className="rounded-2xl overflow-hidden group hover:shadow-xl transition">
    <div className="h-52 w-full overflow-hidden">
      <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition" />
    </div>
    <CardContent className="p-4 flex items-center justify-between">
      <h3 className="text-lg font-semibold">{title}</h3>
      <Button className="rounded-2xl px-4 py-2 text-sm">Otvori</Button>
    </CardContent>
  </Card>
);

function AdminPanel({
  open,
  onClose,
  onSave,
  editing,
}: {
  open: boolean;
  onClose: () => void;
  onSave: (p: ProductT) => void;
  editing?: ProductT | null;
}) {
  const [id, setId] = useState(editing?.id || "");
  const [name, setName] = useState(editing?.name || "");
  const [priceRSD, setPriceRSD] = useState<number>(editing?.priceRSD || 0);
  const [img, setImg] = useState(editing?.img || "");
  const [collection, setCollection] = useState<CollectionKey>(editing?.collection || "Essentials");

  useEffect(() => {
    setId(editing?.id || "");
    setName(editing?.name || "");
    setPriceRSD(editing?.priceRSD || 0);
    setImg(editing?.img || "");
    setCollection(editing?.collection || "Essentials");
  }, [editing, open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/30 flex items-end md:items-center justify-center">
      <div className="bg-white w-full md:w-[640px] rounded-t-2xl md:rounded-2xl p-6 max-h-[90vh] overflow-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold">{editing ? "Izmeni proizvod" : "Dodaj proizvod"}</h3>
          <Button variant="outline" className="rounded-2xl" onClick={onClose}>Zatvori</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1">
            <span className="text-sm text-gray-600">ID (unikatan, npr. ess-005)</span>
            <input className="border rounded-xl px-3 py-2" value={id} onChange={(e) => setId(e.target.value)} placeholder="ess-005" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm text-gray-600">Naziv</span>
            <input className="border rounded-xl px-3 py-2" value={name} onChange={(e) => setName(e.target.value)} placeholder="Minimal Chain" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm text-gray-600">Cena (RSD)</span>
            <input type="number" className="border rounded-xl px-3 py-2" value={priceRSD} onChange={(e) => setPriceRSD(Number(e.target.value))} placeholder="7990" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm text-gray-600">URL fotografije</span>
            <input className="border rounded-xl px-3 py-2" value={img} onChange={(e) => setImg(e.target.value)} placeholder="https://..." />
          </label>
          <label className="flex flex-col gap-1 md:col-span-2">
            <span className="text-sm text-gray-600">Kolekcija</span>
            <select className="border rounded-xl px-3 py-2" value={collection} onChange={(e) => setCollection(e.target.value as CollectionKey)}>
              {COLLECTIONS.map((c) => (
                <option key={c.key} value={c.key}>
                  {c.title}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <Button variant="outline" className="rounded-2xl" onClick={onClose}>Otkaži</Button>
          <Button
            className="rounded-2xl"
            onClick={() => {
              if (!id || !name || !img || !priceRSD) return alert("Popuni ID, Naziv, URL slike i cenu");
              onSave({ id, name, img, priceRSD, collection });
              onClose();
            }}
          >
            Sačuvaj
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function ShopHome() {
  const [products, setProducts] = useState<ProductT[]>([]);
  const [adminOpen, setAdminOpen] = useState(false);
  const [editing, setEditing] = useState<ProductT | null>(null);

  useEffect(() => {
    setProducts(loadProducts());
  }, []);

  useEffect(() => {
    saveProducts(products);
  }, [products]);

  const essentials = useMemo(() => products.filter((p) => p.collection === "Essentials"), [products]);

  function upsertProduct(newP: ProductT) {
    setProducts((prev) => {
      const idx = prev.findIndex((x) => x.id === newP.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = newP;
        return copy;
      }
      return [newP, ...prev];
    });
  }
  function deleteProduct(id: string) {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="w-full py-6 shadow-md bg-white sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold tracking-wide">Julia Jewelry</span>
            <span className="text-xs px-2 py-1 bg-black text-white rounded-full">RSD</span>
          </div>
          <nav className="hidden sm:flex items-center gap-6 text-sm">
            <a className="font-semibold" href="#collections">Collections</a>
            <a className="text-gray-500 hover:text-gray-900" href="#essentials">Essentials</a>
            <a className="text-gray-500 hover:text-gray-900" href="#contact">Kontakt</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button className="rounded-2xl px-4 py-2 text-sm" variant="outline" onClick={() => { setEditing(null); setAdminOpen(true); }}>+ Proizvod</Button>
            <Button className="rounded-2xl px-6 py-2 text-base">Cart (0)</Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="w-full bg-gray-100 py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Handmade Luxury Jewelry</h1>
            <p className="text-lg text-gray-600 mb-6">
              Dodaj svoje fotke i cene u RSD — sve čuvamo lokalno u tvom browseru (bez servera).
            </p>
            <div className="flex gap-3">
              <a href="#collections"><Button className="rounded-2xl px-6 py-3 text-base">Shop Collections</Button></a>
              <a href="#essentials"><Button className="rounded-2xl px-6 py-3 text-base" variant="outline">Essentials</Button></a>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden h-72 md:h-96">
            <img
              className="w-full h-full object-cover"
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
              alt="Hero"
            />
          </div>
        </div>
      </section>

      {/* Collections Grid */}
      <section id="collections" className="max-w-6xl mx-auto py-14 px-4">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Kolekcije</h2>
            <p className="text-gray-600">Istraži i pronađi svoj signature set</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {COLLECTIONS.map((c) => (
            <CollectionCard key={c.key} title={c.title} img={c.img} />
          ))}
        </div>
      </section>

      {/* Essentials — Featured */}
      <section id="essentials" className="bg-gray-50">
        <div className="max-w-6xl mx-auto py-14 px-4">
          <div className="mb-4">
            <h2 className="text-2xl font-bold">Essentials — Featured</h2>
            <p className="text-gray-600">Bestseleri koje kupci najviše vole</p>
          </div>
          {products.length === 0 ? (
            <p className="text-gray-500">Još nema proizvoda. Dodaj prvi proizvod klikom na "+ Proizvod".</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {(essentials.length ? essentials : products).map((p) => (
                <ProductCard key={p.id} p={p} onEdit={(prod) => { setEditing(prod); setAdminOpen(true); }} onDelete={deleteProduct} />
              ))}
            </div>
          )}
          <div className="mt-6 text-center">
            <Button className="rounded-2xl px-6 py-3 text-base" onClick={() => { setEditing(null); setAdminOpen(true); }}>Dodaj još proizvoda</Button>
          </div>
        </div>
      </section>

      {/* Contact / Custom CTA */}
      <section id="contact" className="max-w-6xl mx-auto px-4 pb-16">
        <div className="rounded-2xl bg-black text-white p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-semibold mb-2">Personalizacija po tvojoj meri</h3>
            <p className="text-gray-300">Gravura, dužina lanca, boja metala i još mnogo toga.</p>
          </div>
        <Button className="rounded-2xl px-6 py-3 text-base bg-white text-black hover:bg-gray-100">Pošalji upit</Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-10 text-center text-gray-500 border-t mt-16">
        © 2025 Julia Jewelry · All Collections (cene u RSD)
      </footer>

      {/* Admin modal */}
      <AdminPanel
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        onSave={upsertProduct}
        editing={editing}
      />
    </div>
  );
}
