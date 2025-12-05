// app/product/[id]/page.tsx
"use client";

import { useEffect, useState } from "react";

export default function ProductDetails({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    fetch(`/api/products/${params.id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [params.id]);

  if (!product) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-72 object-cover rounded"
      />

      <h1 className="mt-5 text-3xl font-bold">{product.name}</h1>
      <p className="text-xl mt-2 font-semibold text-gray-700">
        ₹{product.price}
      </p>

      <p className="mt-4 text-gray-600">{product.description}</p>

      <button className="mt-6 bg-green-600 text-white px-5 py-3 rounded">
        Add to Cart
      </button>
    </div>
  );
}
