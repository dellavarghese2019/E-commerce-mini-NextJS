"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div className="container py-5">
      <h1 className="text-center fw-bold mb-4">Our Products</h1>

  
      <div
        className="d-flex gap-4 overflow-auto pb-3"
        style={{ whiteSpace: "nowrap" }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="card shadow-sm"
            style={{
              minWidth: "260px",
              display: "inline-block",
            }}
          >
            <img
              src={product.image}
              className="card-img-top"
              alt={product.name}
              style={{ height: "220px", objectFit: "cover" }}
            />

            <div className="card-body d-flex flex-column justify-content-between">
              <div>
                <h5 className="card-title fw-bold">{product.name}</h5>
                <p className="text-muted fw-semibold">₹{product.price}</p>
              </div>

              <Link href={`/product/${product.id}`} className="w-100 mt-3">
                <button className="btn btn-primary w-100">View Details</button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
