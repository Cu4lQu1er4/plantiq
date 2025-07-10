import { NextResponse } from "next/server";
import { products } from "@/data/products";

export async function GET(request, { params }) {
  const product = products.find((p) => p.id === params.id);
  if (!product) {
    return NextResponse.json({ error: "Producto no encontrado" }, { status: 404 });
  }
  return NextResponse.json(product);
}

export async function PATCH(request, { params }) {
  const data = await request.json();
  const product = products.find((p) => p.id === params.id);
  if (!product) {
    return NextResponse.json({ error: "Producto no encontrado" }, { status: 404 });
  }
  const quantity = Number(data.quantity);
  if (!quantity || quantity < 1 || quantity > product.stock) {
    return NextResponse.json({ error: "Cantidad inválida" }, { status: 400 });
  }
  product.stock -= quantity;
  return NextResponse.json(product);
}
