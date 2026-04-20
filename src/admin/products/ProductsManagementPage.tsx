import { FormEvent, useEffect, useState } from "react";
import AdminPageHeader from "@/admin/components/AdminPageHeader";
import DataTable from "@/admin/components/DataTable";
import Modal from "@/admin/components/Modal";
import {
  deleteAdminProduct,
  deletePromotion,
  getAdminProducts,
  getPromotions,
  saveAdminProduct,
  savePromotion,
} from "@/admin/services/adminApi";
import { AdminProduct, Promotion } from "@/admin/services/types";

const initialProductForm = {
  name: "",
  price: 10,
  stock: 1,
  category: "Hair Care",
};

const initialPromoForm = {
  code: "",
  label: "",
  discountPercent: 10,
  startsAt: new Date().toISOString().slice(0, 10),
  endsAt: new Date().toISOString().slice(0, 10),
  active: true,
};

const ProductsManagementPage = () => {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [promotions, setPromotions] = useState<Promotion[]>([]);

  const [productModal, setProductModal] = useState(false);
  const [productEditingId, setProductEditingId] = useState<string | undefined>();
  const [productForm, setProductForm] = useState(initialProductForm);

  const [promoModal, setPromoModal] = useState(false);
  const [promoEditingId, setPromoEditingId] = useState<string | undefined>();
  const [promoForm, setPromoForm] = useState(initialPromoForm);

  useEffect(() => {
    const load = async () => {
      const [productsData, promotionsData] = await Promise.all([
        getAdminProducts(),
        getPromotions(),
      ]);
      setProducts(productsData);
      setPromotions(promotionsData);
    };
    void load();
  }, []);

  const onProductSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = await saveAdminProduct(productForm, productEditingId);
    setProducts(data);
    setProductModal(false);
  };

  const onPromoSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = await savePromotion(promoForm, promoEditingId);
    setPromotions(data);
    setPromoModal(false);
  };

  const productColumns = [
    { key: "name", title: "Produit", render: (row: AdminProduct) => row.name },
    { key: "category", title: "Catégorie", render: (row: AdminProduct) => row.category },
    { key: "price", title: "Prix", render: (row: AdminProduct) => `€${row.price}` },
    {
      key: "stock",
      title: "Stock",
      render: (row: AdminProduct) => (
        <span className={`${row.stock <= 10 ? "text-destructive" : "text-foreground"}`}>
          {row.stock}
        </span>
      ),
    },
    {
      key: "actions",
      title: "Actions",
      render: (row: AdminProduct) => (
        <div className="flex gap-2">
          <button
            onClick={() => {
              setProductEditingId(row.id);
              setProductForm({
                name: row.name,
                price: row.price,
                stock: row.stock,
                category: row.category,
              });
              setProductModal(true);
            }}
            className="rounded border border-border px-2 py-1 text-xs hover:border-primary hover:text-primary"
          >
            Modifier
          </button>
          <button
            onClick={async () => setProducts(await deleteAdminProduct(row.id))}
            className="rounded border border-border px-2 py-1 text-xs hover:border-destructive hover:text-destructive"
          >
            Supprimer
          </button>
        </div>
      ),
    },
  ];

  const promotionColumns = [
    { key: "code", title: "Code", render: (row: Promotion) => row.code },
    { key: "label", title: "Promotion", render: (row: Promotion) => row.label },
    {
      key: "discount",
      title: "Réduction",
      render: (row: Promotion) => `${row.discountPercent}%`,
    },
    {
      key: "period",
      title: "Période",
      render: (row: Promotion) => `${row.startsAt} → ${row.endsAt}`,
    },
    {
      key: "actions",
      title: "Actions",
      render: (row: Promotion) => (
        <div className="flex gap-2">
          <button
            onClick={() => {
              setPromoEditingId(row.id);
              setPromoForm({
                code: row.code,
                label: row.label,
                discountPercent: row.discountPercent,
                startsAt: row.startsAt,
                endsAt: row.endsAt,
                active: row.active,
              });
              setPromoModal(true);
            }}
            className="rounded border border-border px-2 py-1 text-xs hover:border-primary hover:text-primary"
          >
            Modifier
          </button>
          <button
            onClick={async () => setPromotions(await deletePromotion(row.id))}
            className="rounded border border-border px-2 py-1 text-xs hover:border-destructive hover:text-destructive"
          >
            Supprimer
          </button>
        </div>
      ),
    },
  ];

  return (
    <main className="space-y-8">
      <AdminPageHeader
        title="Catalogue produits & promotions"
        subtitle="CRUD des produits, gestion du stock et des codes promo."
      />

      <section className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">Produits</h2>
          <button
            onClick={() => {
              setProductEditingId(undefined);
              setProductForm(initialProductForm);
              setProductModal(true);
            }}
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Nouveau produit
          </button>
        </div>
        <DataTable columns={productColumns} data={products} />
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">Promotions</h2>
          <button
            onClick={() => {
              setPromoEditingId(undefined);
              setPromoForm(initialPromoForm);
              setPromoModal(true);
            }}
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Nouvelle promo
          </button>
        </div>
        <DataTable columns={promotionColumns} data={promotions} />
      </section>

      <Modal
        open={productModal}
        title={productEditingId ? "Modifier le produit" : "Créer un produit"}
        onClose={() => setProductModal(false)}
      >
        <form onSubmit={onProductSubmit} className="space-y-3">
          <input
            required
            value={productForm.name}
            onChange={(event) => setProductForm((p) => ({ ...p, name: event.target.value }))}
            placeholder="Nom"
            className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
          />
          <input
            type="number"
            min={1}
            value={productForm.price}
            onChange={(event) => setProductForm((p) => ({ ...p, price: Number(event.target.value) }))}
            placeholder="Prix"
            className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
          />
          <input
            type="number"
            min={0}
            value={productForm.stock}
            onChange={(event) => setProductForm((p) => ({ ...p, stock: Number(event.target.value) }))}
            placeholder="Stock"
            className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
          />
          <input
            value={productForm.category}
            onChange={(event) =>
              setProductForm((p) => ({ ...p, category: event.target.value }))
            }
            placeholder="Catégorie"
            className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
          />
          <button className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
            Enregistrer
          </button>
        </form>
      </Modal>

      <Modal
        open={promoModal}
        title={promoEditingId ? "Modifier la promotion" : "Créer une promotion"}
        onClose={() => setPromoModal(false)}
      >
        <form onSubmit={onPromoSubmit} className="space-y-3">
          <input
            required
            value={promoForm.code}
            onChange={(event) => setPromoForm((p) => ({ ...p, code: event.target.value.toUpperCase() }))}
            placeholder="Code promo"
            className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
          />
          <input
            required
            value={promoForm.label}
            onChange={(event) => setPromoForm((p) => ({ ...p, label: event.target.value }))}
            placeholder="Label"
            className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
          />
          <input
            type="number"
            min={1}
            max={90}
            value={promoForm.discountPercent}
            onChange={(event) =>
              setPromoForm((p) => ({ ...p, discountPercent: Number(event.target.value) }))
            }
            placeholder="Réduction %"
            className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
          />
          <div className="grid gap-3 md:grid-cols-2">
            <input
              type="date"
              value={promoForm.startsAt}
              onChange={(event) => setPromoForm((p) => ({ ...p, startsAt: event.target.value }))}
              className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
            />
            <input
              type="date"
              value={promoForm.endsAt}
              onChange={(event) => setPromoForm((p) => ({ ...p, endsAt: event.target.value }))}
              className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <label className="inline-flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={promoForm.active}
              onChange={(event) => setPromoForm((p) => ({ ...p, active: event.target.checked }))}
            />
            Promotion active
          </label>
          <button className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
            Enregistrer
          </button>
        </form>
      </Modal>
    </main>
  );
};

export default ProductsManagementPage;
