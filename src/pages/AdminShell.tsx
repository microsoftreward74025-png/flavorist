import { FormEvent, useState } from 'react';
import { BRAND_IMAGES } from '../data/catalog';
import {
  AdminPageId,
  CategoryId,
  CustomerRecord,
  DealOffer,
  MenuItem,
  OrderRecord,
  OrderStatus,
  ProductPrices,
} from '../types/flavorist';
import { WEEKLY_SALES } from '../data/catalog';

interface AdminShellProps {
  catalog: MenuItem[];
  orders: OrderRecord[];
  customers: CustomerRecord[];
  offers: DealOffer[];
  onCycleOrderStatus: (orderId: string) => void;
  onSaveMenuItem: (item: MenuItem, isNew: boolean) => void;
  onDeleteMenuItem: (itemId: string) => void;
  onToggleOffer: (offerId: string) => void;
  onExitToCustomer: () => void;
  onShowToast: (msg: string) => void;
}

const CAT_LABELS: Record<CategoryId, string> = {
  pizza: 'Pizza',
  burgers: 'Burgers',
  shawarma: 'Shawarma',
  fried: 'Fried Items',
};

const DEFAULT_CAT_IMAGES: Record<CategoryId, string> = {
  pizza: BRAND_IMAGES.malaiBotiPizza,
  burgers: BRAND_IMAGES.zingerBurger,
  shawarma: BRAND_IMAGES.chickenCheeseShawarma,
  fried: BRAND_IMAGES.friedWings,
};

function getStatusBadgeClass(status: OrderStatus): string {
  switch (status) {
    case 'New':
      return 'bg-primary text-on-primary';
    case 'Preparing':
      return 'bg-flame-yellow text-on-flame-yellow';
    case 'Out for Delivery':
      return 'bg-cream-gold text-secondary';
    case 'Delivered':
      return 'bg-success text-on-success';
    case 'Cancelled':
      return 'bg-fire-red text-on-fire-red';
  }
}

export function AdminShell({
  catalog,
  orders,
  customers,
  offers,
  onCycleOrderStatus,
  onSaveMenuItem,
  onDeleteMenuItem,
  onToggleOffer,
  onExitToCustomer,
  onShowToast,
}: AdminShellProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminEmail, setAdminEmail] = useState('admin@flavorist.pk');
  const [adminPassword, setAdminPassword] = useState('••••••••');
  const [activeTab, setActiveTab] = useState<AdminPageId>('dashboard');
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(orders[0] ?? null);

  // Delete confirmation modal state
  const [deleteTarget, setDeleteTarget] = useState<MenuItem | null>(null);

  // Add/Edit menu item modal state
  const [menuModalOpen, setMenuModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [formName, setFormName] = useState('');
  const [formCat, setFormCat] = useState<CategoryId>('pizza');
  const [formDesc, setFormDesc] = useState('');
  const [formSmall, setFormSmall] = useState('');
  const [formMed, setFormMed] = useState('');
  const [formLarge, setFormLarge] = useState('');
  const [formBase, setFormBase] = useState('');
  const [formImgPreview, setFormImgPreview] = useState('');
  const [formAvailable, setFormAvailable] = useState(true);

  const handleAdminLogin = (e: FormEvent) => {
    e.preventDefault();
    setIsAuthenticated(true);
    setActiveTab('dashboard');
  };

  const openAddModal = () => {
    setEditingItem(null);
    setFormName('');
    setFormCat('pizza');
    setFormDesc('');
    setFormSmall('500');
    setFormMed('1000');
    setFormLarge('1400');
    setFormBase('');
    setFormImgPreview('');
    setFormAvailable(true);
    setMenuModalOpen(true);
  };

  const openEditModal = (item: MenuItem) => {
    setEditingItem(item);
    setFormName(item.name);
    setFormCat(item.cat);
    setFormDesc(item.desc);
    setFormSmall(item.prices.S !== undefined ? String(item.prices.S) : '');
    setFormMed(item.prices.M !== undefined ? String(item.prices.M) : '');
    setFormLarge(item.prices.L !== undefined ? String(item.prices.L) : '');
    setFormBase(item.prices.base !== undefined ? String(item.prices.base) : '');
    setFormImgPreview(item.img);
    setFormAvailable(item.available);
    setMenuModalOpen(true);
  };

  const handleSaveItem = (e: FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) {
      onShowToast('Please enter an item name.');
      return;
    }

    const prices: ProductPrices = {};
    const sNum = Number(formSmall);
    const mNum = Number(formMed);
    const lNum = Number(formLarge);
    const baseNum = Number(formBase);

    if (formSmall.trim() || formMed.trim() || formLarge.trim()) {
      if (sNum > 0) prices.S = sNum;
      if (mNum > 0) prices.M = mNum;
      if (lNum > 0) prices.L = lNum;
    } else if (baseNum > 0) {
      prices.base = baseNum;
    } else {
      prices.base = 350;
    }

    const saved: MenuItem = {
      id: editingItem?.id ?? `custom-${Date.now()}`,
      name: formName.trim(),
      cat: formCat,
      desc: formDesc.trim() || 'Freshly prepared at Flavorist Fast Food.',
      img: formImgPreview || editingItem?.img || DEFAULT_CAT_IMAGES[formCat],
      prices,
      isDeal: editingItem?.isDeal,
      included: editingItem?.included,
      available: formAvailable,
    };

    onSaveMenuItem(saved, !editingItem);
    setMenuModalOpen(false);
    onShowToast(editingItem ? 'Menu item updated!' : 'Menu item added!');
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    onDeleteMenuItem(deleteTarget.id);
    onShowToast(`Deleted "${deleteTarget.name}"`);
    setDeleteTarget(null);
  };

  // Live metrics derived from baseline + real session orders
  const extraOrdersCount = Math.max(0, orders.length - 2);
  const extraSalesSum = orders
    .slice(0, extraOrdersCount)
    .reduce((acc, o) => acc + o.total, 0);
  const totalOrdersDisplay = 148 + extraOrdersCount;
  const todaySalesDisplay = 18450 + extraSalesSum;
  const activeOrdersDisplay =
    4 +
    orders.filter((o) => o.status !== 'Delivered' && o.status !== 'Cancelled').length;

  if (!isAuthenticated) {
    return (
      <section className="flex-1 flex items-center justify-center py-section px-gutter-md sm:px-gutter-xl">
        <form
          onSubmit={handleAdminLogin}
          className="max-w-md w-full bg-surface text-on-surface rounded-xl p-gutter-xl shadow-lg flex flex-col gap-gutter-md page-enter"
        >
          <div className="flex items-center justify-center gap-2">
            <img
              src={BRAND_IMAGES.logo}
              width={48}
              height={48}
              decoding="async"
              referrerPolicy="no-referrer"
              alt="Flavorist Logo"
              className="w-12 h-12 rounded-full bg-secondary object-contain"
            />
            <span className="font-headline text-headline-lg text-secondary uppercase">
              Flavorist Admin
            </span>
          </div>
          <input
            type="text"
            value={adminEmail}
            onChange={(e) => setAdminEmail(e.target.value)}
            aria-label="Admin email"
            className="rounded-lg border border-outline-subtle bg-surface-container/50 px-3 py-2.5 text-on-surface focus:outline-none focus:border-primary"
          />
          <input
            type="password"
            value={adminPassword}
            onChange={(e) => setAdminPassword(e.target.value)}
            aria-label="Admin password"
            className="rounded-lg border border-outline-subtle bg-surface-container/50 px-3 py-2.5 text-on-surface focus:outline-none focus:border-primary"
          />
          <button
            type="submit"
            className="btn-proto w-full bg-primary text-on-primary font-label text-label-lg py-3 rounded-full hover:bg-flame-yellow"
          >
            Login to Dashboard
          </button>
          <button
            type="button"
            onClick={onExitToCustomer}
            className="font-label text-label-sm text-outline hover:text-secondary underline text-center"
          >
            ← Back to Customer Storefront
          </button>
        </form>
      </section>
    );
  }

  const navTabs: { id: AdminPageId; label: string }[] = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'orders', label: 'Orders' },
    { id: 'menu', label: 'Menu Management' },
    { id: 'customers', label: 'Customers' },
    { id: 'offers', label: 'Offers & Deals' },
  ];

  const activeSelectedOrder =
    selectedOrder ? orders.find((o) => o.id === selectedOrder.id) ?? selectedOrder : null;

  return (
    <section className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-screen">
      {/* Persistent Admin Sidebar */}
      <aside className="lg:col-span-3 bg-chocolate-dark text-on-chocolate-dark p-gutter-lg flex flex-col justify-between gap-gutter-lg border-b lg:border-b-0 lg:border-r border-outline/30">
        <div className="flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <img
                src={BRAND_IMAGES.logo}
                width={40}
                height={40}
                decoding="async"
                referrerPolicy="no-referrer"
                alt="Flavorist Logo"
                className="w-10 h-10 rounded-full bg-secondary object-contain"
              />
              <span className="font-script text-script-md text-cream-gold">Flavorist Admin</span>
            </div>
            <button
              type="button"
              onClick={onExitToCustomer}
              className="text-label-sm text-cream-gold/80 hover:text-primary underline whitespace-nowrap"
            >
              Storefront
            </button>
          </div>

          <nav className="flex flex-wrap lg:flex-col gap-1.5" aria-label="Admin Navigation">
            {navTabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`text-left px-4 py-2.5 rounded-full font-label text-label-lg whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'text-on-chocolate-dark hover:bg-secondary'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        <button
          type="button"
          onClick={() => setIsAuthenticated(false)}
          className="btn-proto bg-fire-red text-on-fire-red font-label text-label-lg py-2.5 px-6 rounded-full"
        >
          Logout
        </button>
      </aside>

      {/* Main Workspace */}
      <div className="lg:col-span-9 p-gutter-lg sm:p-gutter-xl bg-secondary text-on-secondary">
        {/* Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="page-enter flex flex-col gap-gutter-lg">
            <h1 className="font-headline text-headline-xl text-cream-gold uppercase">Dashboard</h1>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg">
              <div className="bg-surface text-on-surface rounded-xl p-gutter-lg shadow-md">
                <span className="font-label text-label-sm text-outline">Total Orders</span>
                <p className="font-headline text-headline-xl text-secondary tabular-nums mt-1">
                  {totalOrdersDisplay}
                </p>
              </div>
              <div className="bg-surface text-on-surface rounded-xl p-gutter-lg shadow-md">
                <span className="font-label text-label-sm text-outline">Today&apos;s Sales</span>
                <p className="font-headline text-headline-xl text-secondary tabular-nums mt-1">
                  Rs. {todaySalesDisplay.toLocaleString()}
                </p>
              </div>
              <div className="bg-surface text-on-surface rounded-xl p-gutter-lg shadow-md">
                <span className="font-label text-label-sm text-outline">Active Orders</span>
                <p className="font-headline text-headline-xl text-secondary tabular-nums mt-1">
                  {activeOrdersDisplay}
                </p>
              </div>
            </div>

            {/* Weekly Sales Bar Chart */}
            <div className="bg-surface text-on-surface rounded-xl p-gutter-lg shadow-md">
              <h2 className="font-headline text-headline-md text-secondary uppercase mb-gutter-md">
                Weekly Sales (PKR)
              </h2>
              <div className="grid grid-cols-7 gap-gutter-sm items-end h-44 pt-4">
                {WEEKLY_SALES.map((bar) => (
                  <div
                    key={bar.day}
                    className="flex flex-col items-center gap-1 h-full justify-end"
                    title={`${bar.day}: Rs. ${bar.amount.toLocaleString()}`}
                  >
                    <div
                      className={`w-full rounded-t-lg transition-transform hover:scale-y-105 origin-bottom ${
                        bar.peak ? 'bg-fire-red' : 'bg-primary'
                      } ${bar.heightClass}`}
                    />
                    <span
                      className={`font-label text-label-sm ${
                        bar.peak ? 'text-secondary font-bold' : 'text-outline'
                      }`}
                    >
                      {bar.day}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Orders */}
        {activeTab === 'orders' && (
          <div className="page-enter flex flex-col gap-gutter-lg">
            <h1 className="font-headline text-headline-xl text-cream-gold uppercase">Orders</h1>
            <div className="bg-surface text-on-surface rounded-xl overflow-x-auto shadow-xl">
              <table className="w-full text-left min-w-[600px]">
                <thead className="bg-surface-container font-label text-label-sm text-secondary uppercase">
                  <tr>
                    <th className="p-4">Order</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Total</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-subtle font-body text-body-md">
                  {orders.map((order) => (
                    <tr
                      key={order.id}
                      onClick={() => setSelectedOrder(order)}
                      className="hover:bg-surface-container/60 transition-colors duration-200 cursor-pointer"
                    >
                      <td className="p-4 font-title text-secondary tabular-nums">{order.id}</td>
                      <td className="p-4">{order.customer}</td>
                      <td className="p-4 tabular-nums">Rs. {order.total.toLocaleString()}</td>
                      <td className="p-4">
                        <span
                          className={`px-3 py-1 rounded-full font-label text-label-sm whitespace-nowrap ${getStatusBadgeClass(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onCycleOrderStatus(order.id);
                          }}
                          className="bg-secondary text-on-secondary px-3 py-1 rounded-full font-label text-label-sm hover:bg-primary hover:text-on-primary transition-colors whitespace-nowrap"
                        >
                          Next Status
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {activeSelectedOrder && (
              <div className="bg-surface text-on-surface rounded-xl p-gutter-lg shadow-xl">
                <h2 className="font-headline text-headline-md text-secondary uppercase">
                  Order {activeSelectedOrder.id} · {activeSelectedOrder.customer}
                </h2>
                <p className="font-body text-body-md text-outline mt-1">
                  Total: Rs. {activeSelectedOrder.total.toLocaleString()} · Address:{' '}
                  {activeSelectedOrder.address} · Payment: {activeSelectedOrder.paymentMethod}
                </p>
                <p className="font-body text-body-md text-secondary mt-1">
                  Items: {activeSelectedOrder.itemsSummary}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Menu Management */}
        {activeTab === 'menu' && (
          <div className="page-enter flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h1 className="font-headline text-headline-xl text-cream-gold uppercase">
                Menu Management
              </h1>
              <button
                type="button"
                onClick={openAddModal}
                className="btn-proto bg-primary text-on-primary font-label text-label-lg px-5 py-2.5 rounded-full whitespace-nowrap"
              >
                + Add New Item
              </button>
            </div>

            <div className="bg-surface text-on-surface rounded-xl divide-y divide-outline-subtle shadow-xl">
              {catalog.map((item) => {
                const pText =
                  item.prices.base !== undefined
                    ? `Rs. ${item.prices.base}`
                    : (['S', 'M', 'L'] as const)
                        .filter((k) => item.prices[k] !== undefined)
                        .map((k) => `${k} Rs. ${item.prices[k]}`)
                        .join(' / ');

                return (
                  <div
                    key={item.id}
                    className="p-4 flex flex-wrap items-center justify-between gap-3 hover:bg-surface-container/50 transition-colors"
                  >
                    <div>
                      <p className="font-title text-title-md text-secondary">{item.name}</p>
                      <p className="font-body text-body-md text-outline">
                        {CAT_LABELS[item.cat]} · {pText} ·{' '}
                        {item.available ? 'Available' : 'Unavailable'}
                      </p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        className="px-3 py-1.5 rounded-full bg-surface-container text-secondary font-label text-label-sm hover:bg-cream-gold transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item)}
                        className="px-3 py-1.5 rounded-full bg-fire-red text-on-fire-red font-label text-label-sm hover:opacity-90 transition-opacity"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Customers */}
        {activeTab === 'customers' && (
          <div className="page-enter flex flex-col gap-gutter-lg">
            <h1 className="font-headline text-headline-xl text-cream-gold uppercase">Customers</h1>
            <div className="bg-surface text-on-surface rounded-xl divide-y divide-outline-subtle shadow-xl">
              {customers.map((c) => (
                <div
                  key={c.id}
                  className="p-4 flex flex-wrap justify-between gap-2 hover:bg-surface-container/50"
                >
                  <span className="font-body text-body-md text-secondary">
                    {c.name} · {c.phone}
                  </span>
                  <span className="font-label text-label-sm text-outline tabular-nums">
                    {c.ordersCount} Orders · {c.area}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Offers & Deals */}
        {activeTab === 'offers' && (
          <div className="page-enter flex flex-col gap-gutter-lg">
            <h1 className="font-headline text-headline-xl text-cream-gold uppercase">
              Offers &amp; Deals
            </h1>
            <div className="flex flex-col gap-gutter-md">
              {offers.map((offer) => (
                <div
                  key={offer.id}
                  className="bg-surface text-on-surface rounded-xl p-gutter-lg shadow-xl flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-title text-title-lg text-secondary">{offer.title}</p>
                    <p className="font-body text-body-md text-outline">
                      {offer.subtitle} · Rs. {offer.price}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onToggleOffer(offer.id);
                      onShowToast(
                        offer.active ? `${offer.title} paused` : `${offer.title} activated`
                      );
                    }}
                    className={`px-4 py-1.5 rounded-full font-label text-label-sm transition-colors ${
                      offer.active
                        ? 'bg-success text-on-success'
                        : 'bg-surface-container text-outline'
                    }`}
                  >
                    {offer.active ? 'Active' : 'Paused'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-chocolate-dark/80 flex items-center justify-center p-4">
          <div className="modal-pop bg-surface text-on-surface rounded-xl p-gutter-xl max-w-sm w-full shadow-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-secondary uppercase">
              Delete Menu Item?
            </h2>
            <p className="font-body text-body-md text-outline">
              Delete &quot;{deleteTarget.name}&quot; from the Flavorist menu?
            </p>
            <div className="flex justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-full bg-surface-container text-secondary font-label text-label-sm"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-full bg-fire-red text-on-fire-red font-label text-label-sm"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Menu Item Modal */}
      {menuModalOpen && (
        <div className="fixed inset-0 z-50 bg-chocolate-dark/80 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveItem}
            className="modal-pop bg-surface text-on-surface rounded-xl p-gutter-xl max-w-md w-full shadow-lg flex flex-col gap-gutter-sm"
          >
            <h2 className="font-headline text-headline-md text-secondary uppercase">
              {editingItem ? 'Edit Menu Item' : 'Add Menu Item'}
            </h2>
            <input
              type="text"
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              placeholder="Item Name"
              className="rounded-lg border border-outline-subtle bg-surface-container/50 px-3 py-2 text-on-surface focus:outline-none focus:border-primary"
            />
            <select
              value={formCat}
              onChange={(e) => setFormCat(e.target.value as CategoryId)}
              aria-label="Category"
              className="rounded-lg border border-outline-subtle bg-surface-container/50 px-3 py-2 text-on-surface focus:outline-none focus:border-primary"
            >
              <option value="pizza">Pizza</option>
              <option value="burgers">Burgers</option>
              <option value="shawarma">Shawarma</option>
              <option value="fried">Fried Items</option>
            </select>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = () => {
                    if (typeof reader.result === 'string') {
                      setFormImgPreview(reader.result);
                    }
                  };
                  reader.readAsDataURL(file);
                }
              }}
              className="font-body text-body-md text-outline"
            />
            <textarea
              rows={2}
              value={formDesc}
              onChange={(e) => setFormDesc(e.target.value)}
              placeholder="Description"
              className="rounded-lg border border-outline-subtle bg-surface-container/50 px-3 py-2 text-on-surface focus:outline-none focus:border-primary"
            />
            {formCat === 'pizza' || formSmall || formMed || formLarge ? (
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="number"
                  value={formSmall}
                  onChange={(e) => setFormSmall(e.target.value)}
                  placeholder="Small Rs."
                  className="rounded-lg border border-outline-subtle px-2 py-1.5 text-on-surface"
                />
                <input
                  type="number"
                  value={formMed}
                  onChange={(e) => setFormMed(e.target.value)}
                  placeholder="Med Rs."
                  className="rounded-lg border border-outline-subtle px-2 py-1.5 text-on-surface"
                />
                <input
                  type="number"
                  value={formLarge}
                  onChange={(e) => setFormLarge(e.target.value)}
                  placeholder="Large Rs."
                  className="rounded-lg border border-outline-subtle px-2 py-1.5 text-on-surface"
                />
              </div>
            ) : (
              <input
                type="number"
                value={formBase}
                onChange={(e) => setFormBase(e.target.value)}
                placeholder="Base Price Rs."
                className="rounded-lg border border-outline-subtle px-3 py-2 text-on-surface"
              />
            )}
            <label className="flex items-center gap-2 font-body text-body-md cursor-pointer">
              <input
                type="checkbox"
                checked={formAvailable}
                onChange={(e) => setFormAvailable(e.target.checked)}
                className="rounded text-primary accent-primary"
              />
              <span>Available for order</span>
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setMenuModalOpen(false)}
                className="px-4 py-2 rounded-full bg-surface-container text-secondary font-label text-label-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-sm hover:bg-flame-yellow"
              >
                Save Item
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
