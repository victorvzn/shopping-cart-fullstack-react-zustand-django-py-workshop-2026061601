import { useCart } from "@/store/cart";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";

interface CartProps {
  onCheckout: () => void;
  className?: string;
}

export const Cart = ({ onCheckout, className }: CartProps) => {
  const { items, increase, decrease, removeItem, clear } =
    useCart();

  const total = items.reduce(
    (acc, i) => acc + i.price * i.quantity,
    0
  );

  return (
    <div
      className={cn(
        "mt-6 w-full p-4 border rounded-xl flex flex-col bg-white lg:mt-0 lg:fixed lg:top-6 lg:right-6 lg:w-96 lg:h-[calc(100vh-3rem)]",
        className
      )}
    >
      <h2 className="text-xl font-bold">Cart</h2>

      <div className="mt-4 max-h-64 overflow-y-auto space-y-2 lg:flex-1 lg:max-h-none">
        {items.map((item) => (
          <div key={item.id} className="flex gap-2 items-center">
            <img src={item.thumbnail} className="h-10 w-10" />

            <p className="flex-1">{item.title}</p>

            <button onClick={() => decrease(item.id)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => increase(item.id)}>+</button>

            <Button onClick={() => removeItem(item.id)}>
              X
            </Button>
          </div>
        ))}
      </div>

      <div className="mt-4 font-bold">Total: {formatCurrency(total)}</div>

      <Button
        className="mt-2 w-full"
        onClick={onCheckout}
        disabled={items.length === 0}
      >
        Checkout
      </Button>

      <Button
        className="mt-2 w-full"
        variant="outline"
        onClick={clear}
        disabled={items.length === 0}
      >
        Clear
      </Button>
    </div>
  );
};