import { ArrowLeft, Minus, Plus, Trash2, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { formatCurrency, Product } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

export interface BagItem {
  product: Product;
  size: string;
  quantity: number;
}

interface BagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: BagItem[];
  onUpdateQuantity: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onClearBag: () => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';
type DeliveryMethod = 'courier' | 'salon';

export function BagDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: BagDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('courier');
  const [orderNumber, setOrderNumber] = useState('');
  const [confirmedTotal, setConfirmedTotal] = useState(0);
  const [savingOrder, setSavingOrder] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
    }
    onClose();
  };

  const handlePlaceOrder = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || savingOrder) return;
    if (deliveryMethod === 'courier' && !address.trim()) return;
    setSavingOrder(true);
    setOrderError(null);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: fullName,
          email,
          address,
          deliveryMethod,
          items: items.map(({ product, size, quantity }) => ({
            productId: product.id,
            productName: product.name,
            size,
            quantity,
            unitPrice: product.price,
          })),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'No se pudo guardar el pedido.');
      setOrderNumber(result.orderNumber);
      setConfirmedTotal(result.total);
      onClearBag();
      setStep('confirmed');
    } catch (error) {
      setOrderError(error instanceof Error ? error.message : 'No se pudo guardar el pedido localmente.');
    } finally {
      setSavingOrder(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/25 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div className="w-full max-w-md bg-white h-full ecrin-ambient-shadow border-l border-[#EAE6DF] flex flex-col">
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[#EAE6DF] flex items-center justify-between">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Return to bag"
                className="p-1 text-[#5E5E5E] hover:text-[#111111] cursor-pointer"
              >
                <ArrowLeft size={16} strokeWidth={1.5} />
              </button>
            )}
            <h2 className="headline-sm text-[#111111]">
              {step === 'bag' && 'Shopping Bag'}
              {step === 'checkout' && 'Atelier Checkout'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="w-9 h-9 rounded-full bg-[#F3F1EC] flex items-center justify-center text-[#111111] cursor-pointer hover:bg-[#EAE6DF] ecrin-transition"
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 'confirmed' ? (
            <div className="py-6">
              <p className="label-caps text-[#767676] mb-2">Receipt · {orderNumber}</p>
              <h3 className="headline-md text-[#111111] mb-3">
                Thank you, {fullName || 'Client'}.
              </h3>
              <p className="text-sm text-[#5E5E5E] leading-relaxed mb-8">
                Your order is being prepared in archival cotton garment wrapping at our Paris
                atelier. A dispatch notice has been sent to {email}.
              </p>

              <div className="p-5 rounded-[0.5rem] bg-[#FAF9F7] border border-[#EAE6DF] space-y-3 mb-8">
                <div className="flex justify-between text-xs">
                  <span className="text-[#767676]">Order Reference</span>
                  <span className="text-[#111111] font-medium tabular-nums">{orderNumber}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#767676]">Dispatch Method</span>
                  <span className="text-[#111111]">
                    {deliveryMethod === 'courier'
                      ? 'Complimentary Express Courier'
                      : 'Paris Rue Saint-Honoré Pickup'}
                  </span>
                </div>
                <div className="flex justify-between text-sm pt-3 border-t border-[#EAE6DF]">
                  <span className="text-[#111111] font-medium">Total Settled</span>
                  <span className="text-[#111111] font-medium tabular-nums">
                    {formatCurrency(confirmedTotal)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="w-full h-[52px] rounded-full bg-[#111111] text-white text-sm font-medium cursor-pointer hover:opacity-90 active:scale-[0.98] ecrin-transition"
              >
                Return to Storefront
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="label-caps text-[#767676] mb-2">Empty Bag</p>
              <p className="headline-md text-[#111111] mb-3">No pieces selected</p>
              <p className="text-sm text-[#5E5E5E] max-w-xs mb-8">
                Explore the Autumn / Winter collection to add tailored outerwear, knitwear, or
                leather objects.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="h-[48px] px-7 rounded-full bg-[#111111] text-white text-sm font-medium cursor-pointer hover:opacity-90 active:scale-[0.98] ecrin-transition"
              >
                Continue Browsing
              </button>
            </div>
          ) : step === 'bag' ? (
            <div className="space-y-6">
              <div className="p-3.5 rounded-[0.5rem] bg-[#FAF9F7] border border-[#EAE6DF]">
                <p className="text-xs text-[#444748]">
                  Complimentary insured courier delivery & signature garment box included.
                </p>
              </div>

              <div className="divide-y divide-[#EAE6DF]">
                {items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="py-5 first:pt-0 flex gap-4"
                  >
                    <div className="w-20 aspect-[3/4] rounded-[0.35rem] overflow-hidden bg-[#F4F3F1] border border-[#EAE6DF] shrink-0">
                      <ResilientImage
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                        aspectClassName="w-full h-full"
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-medium text-[#111111] leading-snug">
                            {item.product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.product.id, item.size)}
                            aria-label={`Remove ${item.product.name}`}
                            className="p-1 text-[#767676] hover:text-[#111111] cursor-pointer"
                          >
                            <Trash2 size={14} strokeWidth={1.25} />
                          </button>
                        </div>
                        <p className="text-xs text-[#767676] mt-0.5">
                          {item.product.colorName} · Size {item.size}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center h-8 rounded-full border border-[#EAE6DF] bg-[#FAF9F7]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.product.id, item.size, -1)}
                            aria-label="Decrease quantity"
                            className="w-8 h-8 flex items-center justify-center text-[#111111] cursor-pointer"
                          >
                            <Minus size={12} strokeWidth={1.5} />
                          </button>
                          <span className="px-2 text-xs font-medium tabular-nums text-[#111111]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.product.id, item.size, 1)}
                            aria-label="Increase quantity"
                            className="w-8 h-8 flex items-center justify-center text-[#111111] cursor-pointer"
                          >
                            <Plus size={12} strokeWidth={1.5} />
                          </button>
                        </div>

                        <span className="text-sm text-[#111111] tabular-nums">
                          {formatCurrency(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-6">
              {orderError && <p role="alert" className="text-sm text-red-700">{orderError}</p>}
              <div>
                <p className="label-caps text-[#767676] mb-3">Delivery Preference</p>
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('courier')}
                    className="w-full p-3.5 rounded-[0.5rem] border border-[#EAE6DF] flex items-center gap-3 text-left cursor-pointer"
                  >
                    <span
                      className={`w-[18px] h-[18px] rounded-full border-[1.25px] flex items-center justify-center shrink-0 ${
                        deliveryMethod === 'courier'
                          ? 'border-[#111111] bg-[#111111]'
                          : 'border-[#747878] bg-white'
                      }`}
                    >
                      {deliveryMethod === 'courier' && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-[#111111]">
                        Complimentary Express Courier
                      </p>
                      <p className="text-xs text-[#767676]">2–3 business days · Insured</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('salon')}
                    className="w-full p-3.5 rounded-[0.5rem] border border-[#EAE6DF] flex items-center gap-3 text-left cursor-pointer"
                  >
                    <span
                      className={`w-[18px] h-[18px] rounded-full border-[1.25px] flex items-center justify-center shrink-0 ${
                        deliveryMethod === 'salon'
                          ? 'border-[#111111] bg-[#111111]'
                          : 'border-[#747878] bg-white'
                      }`}
                    >
                      {deliveryMethod === 'salon' && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-[#111111]">
                        Boutique Pickup — Rue Saint-Honoré
                      </p>
                      <p className="text-xs text-[#767676]">Ready within 4 hours</p>
                    </div>
                  </button>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label htmlFor="checkout-name" className="block label-caps text-[#767676] mb-1.5">
                    Recipient Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Soren Lindqvist"
                    className="w-full py-2.5 bg-transparent border-b border-[#EAE6DF] text-sm text-[#111111] placeholder:text-[#767676]/70 focus:outline-none focus:border-[#111111]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block label-caps text-[#767676] mb-1.5"
                  >
                    Email for Dispatch Notice
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@domain.com"
                    className="w-full py-2.5 bg-transparent border-b border-[#EAE6DF] text-sm text-[#111111] placeholder:text-[#767676]/70 focus:outline-none focus:border-[#111111]"
                  />
                </div>

                {deliveryMethod === 'courier' && (
                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block label-caps text-[#767676] mb-1.5"
                    >
                      Shipping Address
                    </label>
                    <input
                      id="checkout-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="14 Rue de Turenne, 75004 Paris"
                      className="w-full py-2.5 bg-transparent border-b border-[#EAE6DF] text-sm text-[#111111] placeholder:text-[#767676]/70 focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                )}
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="px-6 py-5 border-t border-[#EAE6DF] bg-[#FAF9F7] space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#5E5E5E]">Subtotal</span>
              <span className="text-[#111111] font-medium tabular-nums">
                {formatCurrency(subtotal)}
              </span>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full h-[52px] rounded-full bg-[#111111] text-white text-sm font-medium tracking-[0.02em] cursor-pointer hover:opacity-90 active:scale-[0.98] ecrin-transition"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                disabled={savingOrder}
                className="w-full h-[52px] rounded-full bg-[#111111] text-white text-sm font-medium tracking-[0.02em] cursor-pointer hover:opacity-90 active:scale-[0.98] ecrin-transition"
              >
                {savingOrder ? 'Saving Order…' : `Complete Order — ${formatCurrency(subtotal)}`}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
