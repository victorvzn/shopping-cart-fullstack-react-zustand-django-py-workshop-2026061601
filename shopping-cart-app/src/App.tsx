import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { ProductList } from "./components/ProductList";
import { Cart } from "./components/Cart";
import { Footer } from "./components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useCart } from "@/store/cart";
import { api } from "@/lib/api";
import { formatCurrency } from "@/lib/format";
import { ShoppingCart } from "lucide-react";

type AppStep = "catalog" | "checkout" | "success";

interface CheckoutResult {
  orderId: number;
  total: number;
  status: string;
}

export default function App() {
  const [step, setStep] = useState<AppStep>("catalog");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [result, setResult] = useState<CheckoutResult | null>(null);
  const [redirectSeconds, setRedirectSeconds] = useState(5);
  const [isMobileCartOpen, setIsMobileCartOpen] = useState(false);

  const { items, clear } = useCart();

  const total = useMemo(
    () => items.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [items]
  );

  const cartItemCount = useMemo(
    () => items.reduce((acc, item) => acc + item.quantity, 0),
    [items]
  );

  useEffect(() => {
    if (step !== "success") return;

    setRedirectSeconds(5);

    const interval = setInterval(() => {
      setRedirectSeconds((current) => {
        if (current <= 1) {
          setCustomerName("");
          setCustomerEmail("");
          setCheckoutError("");
          setResult(null);
          setStep("catalog");
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [step]);

  const goToCheckout = () => {
    if (items.length === 0) return;
    setCheckoutError("");
    setIsMobileCartOpen(false);
    setStep("checkout");
  };

  const handleCheckoutSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (items.length === 0) {
      setCheckoutError("Your cart is empty.");
      return;
    }

    setIsSubmitting(true);
    setCheckoutError("");

    try {
      const response = await api.post("/checkout/", {
        customer_name: customerName,
        customer_email: customerEmail,
        items: items.map((item) => ({
          product_id: item.id,
          quantity: item.quantity,
        })),
      });

      setResult({
        orderId: response.data.order_id,
        total: response.data.total,
        status: response.data.status,
      });

      clear();
      setStep("success");
    } catch (error: any) {
      setCheckoutError(
        error?.response?.data?.detail ?? "Checkout failed. Try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const startNewOrder = () => {
    setCustomerName("");
    setCustomerEmail("");
    setCheckoutError("");
    setResult(null);
    setStep("catalog");
  };

  return (
    <div
      className={
        step === "catalog"
          ? "p-4 sm:p-6 lg:pr-112"
          : "p-4 sm:p-6"
      }
    >
      <header className="mb-6 flex items-center justify-between gap-3">
        <h1 className="text-2xl sm:text-3xl font-bold">Shopping Cart</h1>

        {step === "catalog" && (
          <Dialog open={isMobileCartOpen} onOpenChange={setIsMobileCartOpen}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="relative lg:hidden"
                aria-label="Open cart"
              >
                <ShoppingCart />

                {cartItemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 min-w-5 px-1.5">
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
            </DialogTrigger>

            <DialogContent className="max-w-[calc(100%-1.5rem)]">
              <DialogHeader>
                <DialogTitle>Your Cart</DialogTitle>
              </DialogHeader>

              <Cart
                onCheckout={goToCheckout}
                className="mt-0 h-auto max-h-[70vh] border-0 p-0"
              />
            </DialogContent>
          </Dialog>
        )}
      </header>

      {step === "catalog" && (
        <>
          <div>
            <ProductList />
          </div>

          <Cart onCheckout={goToCheckout} className="hidden lg:flex" />
        </>
      )}

      {step === "checkout" && (
        <div className="min-h-[calc(100vh-10rem)] flex items-center justify-center">
          <section className="w-full max-w-xl rounded-xl border p-6">
            <h2 className="text-2xl font-bold">Checkout</h2>
            <p className="mt-2 text-sm text-gray-600">
              Complete your order details to finish the purchase.
            </p>

            <form className="mt-6 space-y-4" onSubmit={handleCheckoutSubmit}>
              <div>
                <label className="mb-1 block text-sm font-medium">
                  Full name
                </label>
                <input
                  type="text"
                  className="w-full rounded-md border px-3 py-2"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full rounded-md border px-3 py-2"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  required
                />
              </div>

              <div className="rounded-md bg-gray-50 p-4">
                <p className="mb-3 text-sm text-gray-600">Order summary</p>
                <div className="space-y-2">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between text-sm"
                    >
                      <p className="truncate pr-3">
                        {item.title} x {item.quantity}
                      </p>
                      <p className="font-medium">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 border-t pt-3 flex items-center justify-between">
                  <p className="text-sm text-gray-600">Order total</p>
                  <p className="text-xl font-bold">{formatCurrency(total)}</p>
                </div>
              </div>

              {checkoutError && (
                <p className="text-sm text-red-600">{checkoutError}</p>
              )}

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep("catalog")}
                  disabled={isSubmitting}
                >
                  Back
                </Button>

                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Processing..." : "Place order"}
                </Button>
              </div>
            </form>
          </section>
        </div>
      )}

      {step === "success" && result && (
        <div className="min-h-[calc(100vh-10rem)] flex items-center justify-center">
          <section className="w-full max-w-xl rounded-xl border p-6">
            <h2 className="text-2xl font-bold text-green-700">
              Purchase completed
            </h2>
            <p className="mt-2 text-gray-700">
              Your order was created successfully.
            </p>

            <div className="mt-4 space-y-1 text-sm">
              <p>
                <span className="font-semibold">Order ID:</span> #{result.orderId}
              </p>
              <p>
                <span className="font-semibold">Status:</span> {result.status}
              </p>
              <p>
                <span className="font-semibold">Total:</span> {formatCurrency(result.total)}
              </p>
            </div>

            <p className="mt-4 text-sm text-gray-600">
              Returning to catalog in {redirectSeconds}s...
            </p>

            <Button className="mt-6" onClick={startNewOrder}>
              Continue shopping
            </Button>
          </section>
        </div>
      )}

      <Footer />
    </div>
  );
}