import { useProducts } from "@/hooks/useProducts";
import { useCart } from "@/store/cart";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/format";

export const ProductList = () => {
  const { products } = useProducts();
  const addItem = useCart((s) => s.addItem);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
      {products.map((p: any) => (
        <div key={p.id} className="border p-4 rounded-xl">
          <img src={p.thumbnail} className="h-40 w-full object-cover" />

          <h2 className="font-bold mt-2">{p.title}</h2>
          <p>{formatCurrency(p.price)}</p>

          <Button
            className="mt-2 w-full"
            onClick={() =>
              addItem({
                id: p.id,
                title: p.title,
                price: p.price,
                thumbnail: p.thumbnail,
              })
            }
          >
            Add to cart
          </Button>
        </div>
      ))}
    </div>
  );
};