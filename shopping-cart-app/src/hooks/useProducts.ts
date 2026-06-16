import { useEffect, useState } from "react";

import { api } from "@/lib/api";

export const useProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/products/")
      .then((res) => setProducts(res.data));
  }, []);

  return { products };
};