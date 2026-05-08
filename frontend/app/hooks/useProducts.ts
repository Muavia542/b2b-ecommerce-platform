"use client";

import { useEffect, useState } from "react";
import { Product, products as staticProducts } from "../data/products";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

export default function useProducts() {
  const [items, setItems] = useState<Product[]>(staticProducts);

  useEffect(() => {
    let active = true;

    fetch(`${API_BASE}/api/products`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data)) {
          setItems(data);
        }
      })
      .catch(() => {
        // keep fallback product data if backend is not available
      });

    return () => {
      active = false;
    };
  }, []);

  return items;
}
