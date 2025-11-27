import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  PaginationSchema,
  TransactionStatusEnum
} from "@/lib/validation";

interface Params {
  params: { id: string };
}

export async function GET(req: NextRequest, { params }: Params) {
  const merchantId = params.id;

  const merchant = await prisma.merchant.findUnique({
    where: { id: merchantId }
  });

  if (!merchant) {
    return NextResponse.json(
      {
        message: "Merchant not found"
      },
      { status: 404 }
    );
  }

  const { searchParams } = new URL(req.url);
  const paginationParsed = PaginationSchema.safeParse({
    page: searchParams.get("page") ?? undefined,
    limit: searchParams.get("limit") ?? undefined
  });

  const page = paginationParsed.success ? paginationParsed.data.page : 1;
  const limit = paginationParsed.success ? paginationParsed.data.limit : 10;
  const skip = (page - 1) * limit;

  const statusParam = searchParams.get("status") ?? undefined;
  const status = TransactionStatusEnum.options.includes(
    statusParam as any
  )
    ? (statusParam as (typeof TransactionStatusEnum.options)[number])
    : undefined;

  const fromStr = searchParams.get("from") ?? undefined;
  const toStr = searchParams.get("to") ?? undefined;

  const from = fromStr ? new Date(fromStr) : undefined;
  const to = toStr ? new Date(toStr) : undefined;

  const where = {
    merchantId,
    status,
    createdAt: {
      gte: from,
      lte: to
    }
  } as any;

  if (!status) delete where.status;
  if (!from) delete where.createdAt.gte;
  if (!to) delete where.createdAt.lte;

  const [transactions, totalItems] = await Promise.all([
    prisma.transaction.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit
    }),
    prisma.transaction.count({ where })
  ]);

  const totalPages = Math.ceil(totalItems / limit);

  return NextResponse.json({
    data: transactions,
    meta: {
      page,
      limit,
      totalItems,
      totalPages
    }
  });
}
