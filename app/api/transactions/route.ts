import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  TransactionCreateSchema,
  type TransactionCreateInput
} from "@/lib/validation";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as TransactionCreateInput;

    const normalized = {
      ...body,
      amount:
        typeof body.amount === "string"
          ? Number(body.amount)
          : body.amount
    };

    const parsed = TransactionCreateSchema.safeParse(normalized);

    if (!parsed.success) {
      return NextResponse.json(
        {
          message: "Validation error",
          errors: parsed.error.issues.map((issue) => ({
            field: issue.path.join("."),
            message: issue.message
          }))
        },
        { status: 400 }
      );
    }

    const merchant = await prisma.merchant.findUnique({
      where: { id: parsed.data.merchantId }
    });

    if (!merchant) {
      return NextResponse.json(
        {
          message: "Merchant not found",
          errors: [{ field: "merchantId", message: "Merchant does not exist" }]
        },
        { status: 404 }
      );
    }

    const tx = await prisma.transaction.create({
      data: {
        merchantId: parsed.data.merchantId,
        amount: parsed.data.amount,
        status: parsed.data.status,
        currency: parsed.data.currency
      }
    });

    return NextResponse.json(tx, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
