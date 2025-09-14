import { NextResponse } from "next/server";
import prisma from "@/src/lib/db";

export async function POST(req: Request) {
  const body = await req.json();
  const { pickup, dropoff, price, customerId } = body;

  const delivery = await prisma.delivery.create({
    data: { pickup, dropoff, price, customerId },
  });

  return NextResponse.json(delivery);
}
