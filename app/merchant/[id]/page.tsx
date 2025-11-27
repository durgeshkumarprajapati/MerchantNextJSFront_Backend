import { prisma } from "@/lib/prisma";
import { PaginationSchema, TransactionStatusEnum } from "@/lib/validation";
import { TransactionStatus, TransactionStatusLabels, AppText } from "@/lib/constants";
import Link from "next/link";
import StylishFilterForm from "@/components/StylishFilterForm";

interface Props {
  params: { id: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

export const dynamic = "force-dynamic";

export default async function MerchantDetailPage({
  params,
  searchParams
}: Props) {
  const merchantId = params.id;

  const merchant = await prisma.merchant.findUnique({
    where: { id: merchantId }
  });

  if (!merchant) {
    return (
      <div style={{ textAlign: "center", padding: "4rem" }}>
        <div style={{ fontSize: "5rem", marginBottom: "1rem" }}>🔍</div>
        <h2 style={{
          fontSize: "2rem",
          marginBottom: "1rem",
          background: "var(--secondary-gradient)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}>
          {AppText.MerchantDetail.NotFoundTitle}
        </h2>
        <p style={{ color: "var(--text-secondary)", marginBottom: "2rem" }}>
          {AppText.MerchantDetail.NotFoundDesc}
        </p>
        <Link href="/merchants" className="btn">
          {AppText.MerchantDetail.BackToMerchants}
        </Link>
      </div>
    );
  }

  const parsed = PaginationSchema.safeParse({
    page: typeof searchParams.page === "string" ? searchParams.page : undefined,
    limit:
      typeof searchParams.limit === "string" ? searchParams.limit : undefined
  });
  const page = parsed.success ? parsed.data.page : 1;
  const limit = parsed.success ? parsed.data.limit : 10;
  const skip = (page - 1) * limit;

  const statusParam =
    typeof searchParams.status === "string" ? searchParams.status : undefined;
  const status = TransactionStatusEnum.options.includes(
    statusParam as any
  )
    ? (statusParam as (typeof TransactionStatusEnum.options)[number])
    : undefined;

  const fromStr =
    typeof searchParams.from === "string" ? searchParams.from : undefined;
  const toStr =
    typeof searchParams.to === "string" ? searchParams.to : undefined;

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

  const [transactions, totalItems, totalAmount, statusCounts] = await Promise.all([
    prisma.transaction.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit
    }),
    prisma.transaction.count({ where }),
    prisma.transaction.aggregate({
      where: { merchantId },
      _sum: { amount: true }
    }),
    prisma.transaction.groupBy({
      by: ["status"],
      where: { merchantId },
      _count: { _all: true }
    })
  ]);

  const totalPages = Math.ceil(totalItems / limit);

  const q = new URLSearchParams();
  if (status) q.set("status", status);
  if (fromStr) q.set("from", fromStr);
  if (toStr) q.set("to", toStr);
  q.set("limit", String(limit));

  const baseUrl = `/merchant/${merchantId}`;

  const getStatusBadgeStyle = (status: string) => {
    switch (status) {
      case TransactionStatus.SUCCESS:
        return { background: "var(--success-gradient)", color: "white" };
      case TransactionStatus.FAILED:
        return { background: "var(--secondary-gradient)", color: "white" };
      case TransactionStatus.PENDING:
        return { background: "var(--accent-gradient)", color: "white" };
      default:
        return { background: "var(--text-light)", color: "white" };
    }
  };

  const statusMap = new Map(statusCounts.map(s => [s.status, s._count._all]));

  return (
    <div>
      {/* Merchant Header */}
      <div style={{
        background: "var(--primary-gradient)",
        borderRadius: "var(--radius-xl)",
        padding: "3rem 2.5rem",
        marginBottom: "2.5rem",
        color: "white",
        boxShadow: "var(--shadow-lg)",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute",
          top: "50%",
          right: "-50px",
          fontSize: "15rem",
          opacity: 0.1,
          transform: "translateY(-50%)"
        }}>
          👤
        </div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <Link href="/merchants" style={{
            color: "rgba(255,255,255,0.9)",
            fontSize: "0.9rem",
            fontWeight: "600",
            marginBottom: "1rem",
            display: "inline-block"
          }}>
            {AppText.MerchantDetail.BackToMerchants}
          </Link>
          <h1 style={{
            fontSize: "3rem",
            marginBottom: "0.5rem",
            color: "white",
            background: "none",
            WebkitTextFillColor: "white",
            fontWeight: "900"
          }}>
            {merchant.name}
          </h1>
          <p style={{
            fontSize: "1.2rem",
            opacity: 0.95,
            margin: 0,
            display: "flex",
            alignItems: "center",
            gap: "0.5rem"
          }}>
            📧 {merchant.email}
          </p>
        </div>
      </div>

      {/* Stats Overview */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "1.5rem",
        marginBottom: "2.5rem"
      }}>
        <div className="stats-card" style={{
          background: "linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)"
        }}>
          <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: "600", marginBottom: "0.5rem" }}>
            {AppText.MerchantDetail.TotalTransactions}
          </div>
          <div style={{ fontSize: "2.5rem", fontWeight: "800", background: "var(--primary-gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            {totalItems}
          </div>
        </div>
        <div className="stats-card" style={{
          background: "linear-gradient(135deg, rgba(79, 172, 254, 0.1) 0%, rgba(0, 242, 254, 0.1) 100%)"
        }}>
          <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: "600", marginBottom: "0.5rem" }}>
            {AppText.MerchantDetail.TotalAmount}
          </div>
          <div style={{ fontSize: "2.5rem", fontWeight: "800", background: "var(--success-gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            ${Number(totalAmount._sum.amount ?? 0).toFixed(2)}
          </div>
        </div>
        <div className="stats-card" style={{
          background: "linear-gradient(135deg, rgba(245, 87, 108, 0.1) 0%, rgba(250, 112, 154, 0.1) 100%)"
        }}>
          <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: "600", marginBottom: "0.5rem" }}>
            {AppText.MerchantDetail.SuccessRate}
          </div>
          <div style={{ fontSize: "2.5rem", fontWeight: "800", background: "var(--secondary-gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            {totalItems > 0 ? Math.round(((statusMap.get("SUCCESS") ?? 0) / totalItems) * 100) : 0}%
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="card" style={{ marginBottom: "2rem" }}>
        <h3 style={{
          fontSize: "1.5rem",
          marginBottom: "1.5rem",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem"
        }}>
          {AppText.MerchantDetail.FilterTitle}
        </h3>
        <StylishFilterForm
          baseUrl={baseUrl}
          status={status}
          fromStr={fromStr}
          toStr={toStr}
          limit={limit}
        />
      </div>

      {/* Transactions Table */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{
          fontSize: "1.8rem",
          marginBottom: "1.5rem",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem"
        }}>
          {AppText.MerchantDetail.TransactionsTitle}
          {status && (
            <span className="badge" style={{
              ...getStatusBadgeStyle(status),
              fontSize: "0.8rem",
              padding: "0.375rem 0.875rem"
            }}>
              {status}
            </span>
          )}
        </h3>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>{AppText.MerchantDetail.Table.Amount}</th>
                <th>{AppText.MerchantDetail.Table.Currency}</th>
                <th>{AppText.MerchantDetail.Table.Status}</th>
                <th>{AppText.MerchantDetail.Table.CreatedAt}</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx.id}>
                  <td style={{ fontWeight: "700", fontSize: "1.05rem" }}>
                    <span style={{
                      background: "var(--accent-gradient)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent"
                    }}>
                      ${Number(tx.amount).toFixed(2)}
                    </span>
                  </td>
                  <td style={{ fontWeight: "600", color: "var(--text-secondary)" }}>
                    {tx.currency}
                  </td>
                  <td>
                    <span className="badge" style={{
                      ...getStatusBadgeStyle(tx.status),
                      fontSize: "0.75rem",
                      padding: "0.375rem 0.875rem"
                    }}>
                      {TransactionStatusLabels[tx.status as TransactionStatus] || tx.status}
                    </span>
                  </td>
                  <td style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                    {new Date(tx.createdAt).toLocaleString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </td>
                </tr>
              ))}
              {transactions.length === 0 && (
                <tr>
                  <td colSpan={4} style={{
                    textAlign: "center",
                    padding: "3rem",
                    color: "var(--text-secondary)",
                    fontSize: "1.1rem"
                  }}>
                    <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📭</div>
                    <div style={{ fontWeight: "600" }}>{AppText.MerchantDetail.NoTransactions}</div>
                    <div style={{ fontSize: "0.9rem", marginTop: "0.5rem" }}>
                      {status || from || to ? AppText.MerchantDetail.NoTransactionsSub : AppText.MerchantDetail.NoTransactionsCreate}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div style={{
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
              href={`${baseUrl}?${new URLSearchParams({
                ...Object.fromEntries(q.entries()),
                page: String(page - 1)
              }).toString()}`}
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
              href={`${baseUrl}?${new URLSearchParams({
                ...Object.fromEntries(q.entries()),
                page: String(page + 1)
              }).toString()}`}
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
