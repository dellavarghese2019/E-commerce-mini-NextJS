"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="navbar navbar-expand-md navbar-light bg-white shadow-sm py-3">
      <div className="container">

      
        <Link href="/" className="navbar-brand fw-bold fs-3">
          MyShop
        </Link>

    
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu Items */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center gap-3">

            <li className="nav-item">
              <Link href="/" className="nav-link fs-5">
                Home
              </Link>
            </li>

            <li className="nav-item position-relative">
              <span className="fs-3" role="img" aria-label="cart">
                🛒
              </span>

              {cartCount > 0 && (
                <span className="badge bg-danger text-white position-absolute top-0 start-100 translate-middle rounded-pill">
                  {cartCount}
                </span>
              )}
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}
