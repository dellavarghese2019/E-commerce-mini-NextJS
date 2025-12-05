import { notFound } from "next/navigation";
import { products } from "../../api/products/data";

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product =  products.find((p) => p.id === parseInt(params.id));
  if (!product) return notFound();

  return (
    <div className="container py-4 py-md-5">
      <div className="row g-4 align-items-start">

        <div className="col-12 col-md-6 d-flex justify-content-center">
          <img
            src={product.image}
            alt={product.name}
            className="img-fluid rounded shadow"
            style={{ maxHeight: "420px", objectFit: "cover" }}
          />
        </div>

   
        <div className="col-12 col-md-6 d-flex flex-column justify-content-between">

          <div>
            <h1 className="fw-bold fs-2">{product.name}</h1>

            <p className="fs-4 fw-semibold text-muted mt-2">
              ₹{product.price}
            </p>

            <p className="mt-3 text-secondary">
              {product.description}
            </p>
          </div>

          <button className="btn btn-primary btn-lg mt-4 mt-md-auto w-100 w-md-auto">
            Add to Cart
          </button>

        </div>
      </div>
    </div>
  );
}
