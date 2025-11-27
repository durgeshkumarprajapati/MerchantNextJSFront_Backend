import { prisma } from "@/lib/prisma";
import { PaginationSchema } from "@/lib/validation";
import { AppText } from "@/lib/constants";
import Link from "next/link";
import { Prisma } from "@prisma/client";
import { ViewDetailsLink } from "../components/ViewDetailsLink";

type Merchant = Prisma.MerchantGetPayload<{}>;

interface Props {
  searchParams: { [key: string]: string | string[] | undefined };
}

export const dynamic = "force-dynamic";

export default async function MerchantsPage({ searchParams }: Props) {
  const getParam = (param: string | string[] | undefined) => {
    if (Array.isArray(param)) return param[0];
    return param;
  };

  const parsed = PaginationSchema.safeParse({
    page: getParam(searchParams.page),
    limit: getParam(searchParams.limit)
  });

  const page = parsed.success ? parsed.data.page : 1;
  const limit = parsed.success ? parsed.data.limit : 10;
  const skip = (page - 1) * limit;

  const [merchants, totalItems] = await Promise.all([
    prisma.merchant.findMany({
      skip,
      take: limit,
      orderBy: { createdAt: "desc" }
    }),
    prisma.merchant.count()
  ]);

  const merchantIds = merchants.map((m: Merchant) => m.id);
  const txSummary =
    merchantIds.length === 0
      ? []
      : await prisma.transaction.groupBy({
        by: ["merchantId"],
        where: { merchantId: { in: merchantIds } },
        _count: { _all: true },
        _sum: { amount: true }
      });

  const summaryMap = new Map<
    string,
    { totalTransactions: number; totalAmount: number }
  >();

  interface TransactionGroup {
    merchantId: string;
    _count: { _all: number };
    _sum: { amount: any };
  }

  txSummary.forEach((row: TransactionGroup) => {
    summaryMap.set(row.merchantId, {
      totalTransactions: row._count._all,
      totalAmount: Number(row._sum.amount ?? 0)
    });
  });

  const totalPages = Math.ceil(totalItems / limit);

  return (
    <div>
      {/* Header Section */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "2rem",
        padding: "1.5rem",
        background: "var(--surface)",
        borderRadius: "var(--radius-lg)",
        border: "1px solid var(--border)",
        boxShadow: "var(--shadow-md)"
      }}>
        <div>
          <h2 style={{
            fontSize: "2rem",
            marginBottom: "0.5rem",
            background: "var(--primary-gradient)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text"
          }}>

            {AppText.Merchants.Title}
          </h2>
          <p style={{
            color: "var(--text-secondary)",
            fontSize: "0.95rem",
            margin: 0
          }}>
            {AppText.Merchants.Subtitle}
          </p>
        </div>
        <Link href="/merchant/new" className="btn" style={{
          background: "var(--primary-gradient)",
          padding: "0.875rem 1.75rem",
          fontSize: "1rem",
          fontWeight: "700"
        }}>
          {AppText.Merchants.AddNew}
        </Link>
      </div>

      {/* Stats Overview */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "1.5rem",
        marginBottom: "2rem"
      }}>
        <div className="stats-card" style={{
          background: "linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)"
        }}>
          <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: "600", marginBottom: "0.5rem" }}>
            {AppText.Merchants.TotalMerchants}
          </div>
          <div style={{ fontSize: "2rem", fontWeight: "800", background: "var(--primary-gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            {totalItems}
          </div>
        </div>
        <div className="stats-card" style={{
          background: "linear-gradient(135deg, rgba(245, 87, 108, 0.1) 0%, rgba(250, 112, 154, 0.1) 100%)"
        }}>
          <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: "600", marginBottom: "0.5rem" }}>
            {AppText.Merchants.CurrentPage}
          </div>
          <div style={{ fontSize: "2rem", fontWeight: "800", background: "var(--secondary-gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            {page} / {totalPages || 1}
          </div>
        </div>
        <div className="stats-card" style={{
          background: "linear-gradient(135deg, rgba(79, 172, 254, 0.1) 0%, rgba(0, 242, 254, 0.1) 100%)"
        }}>
          <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: "600", marginBottom: "0.5rem" }}>
            {AppText.Merchants.Showing}
          </div>
          <div style={{ fontSize: "2rem", fontWeight: "800", background: "var(--success-gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            {merchants.length}
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>{AppText.Merchants.Table.Name}</th>
              <th>{AppText.Merchants.Table.Email}</th>
              <th>{AppText.Merchants.Table.Transactions}</th>
              <th>{AppText.Merchants.Table.TotalAmount}</th>
              <th>{AppText.Merchants.Table.Actions}</th>
            </tr>
          </thead>
          <tbody>
            {merchants.map((m: Merchant) => {
              const s = summaryMap.get(m.id) ?? {
                totalTransactions: 0,
                totalAmount: 0
              };
              return (
                <tr key={m.id} style={{ cursor: "pointer" }}>
                  <td style={{ fontWeight: "600", color: "var(--text)" }}>{m.name}</td>
                  <td style={{ color: "var(--text-secondary)" }}>{m.email}</td>
                  <td>
                    <span className="badge" style={{
                      background: s.totalTransactions > 0 ? "var(--success-gradient)" : "var(--text-light)",
                      padding: "0.375rem 0.875rem",
                      borderRadius: "var(--radius-xl)",
                      fontSize: "0.8rem",
                      fontWeight: "700"
                    }}>
                      {s.totalTransactions} txns
                    </span>
                  </td>
                  <td style={{ fontWeight: "700", fontSize: "1.05rem" }}>
                    <span style={{
                      background: "var(--accent-gradient)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent"
                    }}>
                      ${s.totalAmount.toFixed(2)}
                    </span>
                  </td>
                  <td>
                    <ViewDetailsLink href={`/merchant/${m.id}`} />
                  </td>
                </tr>
              );
            })}
            {merchants.length === 0 && (
              <tr>
                <td colSpan={5} style={{
                  textAlign: "center",
                  padding: "3rem",
                  color: "var(--text-secondary)",
                  fontSize: "1.1rem"
                }}>
                  <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📭</div>
                  <div style={{ fontWeight: "600" }}>{AppText.Merchants.NoMerchants}</div>
                  <div style={{ fontSize: "0.9rem", marginTop: "0.5rem" }}>
                    {AppText.Merchants.NoMerchantsSub}
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{
        marginTop: "2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1.5rem",
        background: "var(--surface)",
        borderRadius: "var(--radius-lg)",
        border: "1px solid var(--border)",
        boxShadow: "var(--shadow-sm)"
      }}>
        <span style={{
          color: "var(--text-secondary)",
          fontSize: "0.95rem",
          fontWeight: "600"
        }}>
          {AppText.Common.Page} {page} of {totalPages || 1}
        </span>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          {page > 1 ? (
            <Link
              href={`/merchants?page=${page - 1}&limit=${limit}`}
              className="btn"
              style={{
                background: "var(--surface)",
                color: "var(--primary)",
                border: "2px solid var(--primary)",
                fontWeight: "700"
              }}
            >

              {AppText.Common.Previous}
            </Link>
          ) : (
            <button
              disabled
              className="btn"
              style={{
                background: "var(--surface)",
                color: "var(--text-light)",
                border: "2px solid var(--border)"
              }}
            >

              {AppText.Common.Previous}
            </button>
          )}

          {page < totalPages ? (
            <Link
              href={`/merchants?page=${page + 1}&limit=${limit}`}
              className="btn"
              style={{
                background: "var(--primary-gradient)",
                fontWeight: "700"
              }}
            >

              {AppText.Common.Next}
            </Link>
          ) : (
            <button
              disabled
              className="btn"
              style={{
                background: "var(--surface)",
                color: "var(--text-light)",
                border: "2px solid var(--border)"
              }}
            >

              {AppText.Common.Next}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
