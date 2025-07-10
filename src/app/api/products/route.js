import { NextResponse } from "next/server";
import { products } from "@/data/products";

export async function GET() {
  return NextResponse.json(products);
}

export async function POST(request) {
  const data = await request.json();
  const newProduct = {
    id: String(products.length + 1),
    name: data.name,
    description: data.description,
    price: Number(data.price),
    category: data.category,
    stock: Number(data.stock),
  };
  products.push(newProduct);
  return NextResponse.json(newProduct, { status: 201 });
}
