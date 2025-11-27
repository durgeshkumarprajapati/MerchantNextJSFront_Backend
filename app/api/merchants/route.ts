import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  MerchantCreateSchema,
  PaginationSchema,
  type MerchantCreateInput
} from "@/lib/validation";
import { Prisma } from "@prisma/client";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const parsedPagination = PaginationSchema.safeParse({
    page: searchParams.get("page") ?? undefined,
    limit: searchParams.get("limit") ?? undefined
  });

  const page = parsedPagination.success ? parsedPagination.data.page : 1;
  const limit = parsedPagination.success ? parsedPagination.data.limit : 10;

  const skip = (page - 1) * limit;
  const take = limit;

  const [merchants, totalItems] = await Promise.all([
    prisma.merchant.findMany({
      skip,
      take,
      orderBy: {
        createdAt: "desc"
      }
    }),
    prisma.merchant.count()
  ]);

  const merchantIds = merchants.map((m) => m.id);
  const txSummary =
    merchantIds.length === 0
      ? []
      : await prisma.transaction.groupBy({
        by: ["merchantId"],
        where: {
          merchantId: { in: merchantIds }
        },
        _count: { _all: true },
        _sum: { amount: true }
      });

  const summaryMap = new Map<
    string,
    { totalTransactions: number; totalAmount: number }
  >();

  txSummary.forEach((row) => {
    summaryMap.set(row.merchantId, {
      totalTransactions: row._count._all,
      totalAmount: Number(row._sum.amount ?? 0)
    });
  });

  const data = merchants.map((m) => {
    const s = summaryMap.get(m.id) ?? {
      totalTransactions: 0,
      totalAmount: 0
    };
    return {
      ...m,
      totalTransactions: s.totalTransactions,
      totalAmount: s.totalAmount
    };
  });

  const totalPages = Math.ceil(totalItems / limit);

  return NextResponse.json({
    data,
    meta: {
      page,
      limit,
      totalItems,
      totalPages
    }
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as MerchantCreateInput;
    const parsed = MerchantCreateSchema.safeParse(body);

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

    const merchant = await prisma.merchant.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email
      }
    });

    return NextResponse.json(merchant, { status: 201 });
  } catch (err: unknown) {
    const e = err as Prisma.PrismaClientKnownRequestError;
    if (e.code === "P2002") {
      return NextResponse.json(
        {
          message: "Email already exists",
          errors: [{ field: "email", message: "Email must be unique" }]
        },
        { status: 409 }
      );
    }

    console.error(err);
    return NextResponse.json(
      {
        message: "Internal server error"
      },
      { status: 500 }
    );
  }
}
