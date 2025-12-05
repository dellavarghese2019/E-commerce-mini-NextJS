
import { NextResponse } from "next/server";

const products = [
  {
    id: 1,
    name: "Smartphone X",
    price: 29999,
    description: "A powerful smartphone with excellent camera.",
    image: "/images/smartphone.jpg",
  },
  {
    id: 2,
    name: "Laptop Pro",
    price: 69999,
    description: "High performance laptop for professionals.",
    image: "/images/laptop.jpg",
  },
  {
    id: 3,
    name: "Headphones",
    price: 4999,
    description: "Noise-cancelling wireless headphones.",
    image: "/images/headphone.jpg",
  },
];

export async function GET() {
  return NextResponse.json(products);
}
