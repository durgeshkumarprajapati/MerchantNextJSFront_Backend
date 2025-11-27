import { prisma } from "@/lib/prisma";
import { TransactionCreateSchema } from "@/lib/validation";
import { TransactionStatus, TransactionStatusLabels, AppText } from "@/lib/constants";
import { redirect } from "next/navigation";
import { SubmitButton } from "../../components/SubmitButton";
import Link from "next/link";

async function createTransaction(formData: FormData) {
  "use server";

  const merchantId = formData.get("merchantId");
  const amountRaw = formData.get("amount");
  const status = formData.get("status");
  const currency = formData.get("currency") || "INR";

  const amount =
    typeof amountRaw === "string" ? Number(amountRaw) : NaN;

  const parsed = TransactionCreateSchema.safeParse({
    merchantId,
    amount,
    status,
    currency
  });

  if (!parsed.success) {
    const params = new URLSearchParams();
    params.set("error", AppText.TransactionNew.ErrorValidationFailed);
    redirect(`/transaction/new?${params.toString()}`);
  }

  const merchant = await prisma.merchant.findUnique({
    where: { id: parsed.data.merchantId }
  });

  if (!merchant) {
    const params = new URLSearchParams();
    params.set("error", AppText.TransactionNew.ErrorMerchantNotFound);
    redirect(`/transaction/new?${params.toString()}`);
  }

  await prisma.transaction.create({
    data: parsed.data
  });

  redirect(`/merchant/${parsed.data.merchantId}`);
}

interface Props {
  searchParams: { [key: string]: string | string[] | undefined };
}

export default async function NewTransactionPage({ searchParams }: Props) {
  const error =
    typeof searchParams.error === "string" ? searchParams.error : undefined;

  const merchants = await prisma.merchant.findMany({
    orderBy: { name: "asc" }
  });

  return (
    <div style={{ maxWidth: "700px", margin: "0 auto" }}>
      {/* Header */}
      <div style={{ marginBottom: "2rem", textAlign: "center" }}>
        <h2 style={{
          fontSize: "2.5rem",
          marginBottom: "0.75rem",
          background: "var(--success-gradient)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}>
          {AppText.TransactionNew.Title}
        </h2>
        <p style={{
          color: "var(--text-secondary)",
          fontSize: "1.05rem"
        }}>
          {AppText.TransactionNew.Subtitle}
        </p>
      </div>

      {/* Form Card */}
      <div className="card" style={{
        background: "var(--surface)",
        position: "relative"
      }}>
        {error && (
          <div className="error-msg" style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem"
          }}>
            <span style={{ fontSize: "1.5rem" }}>⚠️</span>
            <div>
              <strong>{AppText.Common.Error}</strong> {error}
            </div>
          </div>
        )}

        <form action={createTransaction} style={{
          display: "flex",
          flexDirection: "column",
          gap: "2rem"
        }}>
          {/* Merchant Selection */}
          <div>
            <label className="label" style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem"
            }}>
              <span style={{ fontSize: "1.2rem" }}>👤</span>
              {AppText.TransactionNew.SelectMerchant}
            </label>
            <select
              name="merchantId"
              required
              className="input"
              style={{
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "1rem",
                padding: "1rem"
              }}
            >
              <option value="">{AppText.Common.ChooseMerchant}</option>
              {merchants.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.email})
                </option>
              ))}
            </select>
            <p style={{
              fontSize: "0.85rem",
              color: "var(--text-light)",
              marginTop: "0.5rem",
              marginBottom: 0
            }}>
              {AppText.TransactionNew.SelectMerchantHelp}
            </p>
          </div>

          {/* Amount Field */}
          <div>
            <label className="label" style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem"
            }}>
              <span style={{ fontSize: "1.2rem" }}>💰</span>
              {AppText.TransactionNew.Amount}
            </label>
            <input
              name="amount"
              type="number"
              step="0.01"
              required
              className="input"
              placeholder="e.g. 1234.56"
              style={{
                fontSize: "1rem",
                padding: "1rem"
              }}
            />
            <p style={{
              fontSize: "0.85rem",
              color: "var(--text-light)",
              marginTop: "0.5rem",
              marginBottom: 0
            }}>
              {AppText.TransactionNew.AmountHelp}
            </p>
          </div>

          {/* Currency Field */}
          <div>
            <label className="label" style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem"
            }}>
              <span style={{ fontSize: "1.2rem" }}>💱</span>
              {AppText.TransactionNew.Currency}
            </label>
            <input
              name="currency"
              type="text"
              defaultValue="INR"
              className="input"
              placeholder="e.g. USD, EUR, INR"
              style={{
                fontSize: "1rem",
                padding: "1rem",
                textTransform: "uppercase"
              }}
            />
            <p style={{
              fontSize: "0.85rem",
              color: "var(--text-light)",
              marginTop: "0.5rem",
              marginBottom: 0
            }}>
              {AppText.TransactionNew.CurrencyHelp}
            </p>
          </div>

          {/* Status Selection */}
          <div>
            <label className="label" style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem"
            }}>
              <span style={{ fontSize: "1.2rem" }}>📊</span>
              {AppText.TransactionNew.Status}
            </label>
            <select
              name="status"
              required
              className="input"
              style={{
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "1rem",
                padding: "1rem"
              }}
            >
              <option value={TransactionStatus.SUCCESS}>✅ {TransactionStatusLabels[TransactionStatus.SUCCESS]} - Transaction completed</option>
              <option value={TransactionStatus.PENDING}>⏳ {TransactionStatusLabels[TransactionStatus.PENDING]} - Awaiting confirmation</option>
              <option value={TransactionStatus.FAILED}>❌ {TransactionStatusLabels[TransactionStatus.FAILED]} - Transaction failed</option>
            </select>
            <p style={{
              fontSize: "0.85rem",
              color: "var(--text-light)",
              marginTop: "0.5rem",
              marginBottom: 0
            }}>
              {AppText.TransactionNew.StatusHelp}
            </p>
          </div>

          {/* Action Buttons */}
          <div style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "flex-end",
            paddingTop: "1rem",
            borderTop: "1px solid var(--border)"
          }}>
            <Link
              href="/merchants"
              className="btn"
              style={{
                background: "var(--surface)",
                color: "var(--text-secondary)",
                border: "2px solid var(--border)"
              }}
            >

              {AppText.TransactionNew.Cancel}
            </Link>
            <SubmitButton />
          </div>
        </form>
      </div>

      {/* Info Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "1.5rem",
        marginTop: "2rem"
      }}>
        <div style={{
          padding: "1.5rem",
          background: "linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)",
          borderRadius: "var(--radius-lg)",
          border: "1px solid rgba(102, 126, 234, 0.2)"
        }}>
          <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>✅</div>
          <h4 style={{
            fontSize: "0.9rem",
            marginBottom: "0.5rem",
            color: "var(--text)",
            fontWeight: "700"
          }}>
            {AppText.TransactionNew.SuccessTitle}
          </h4>
          <p style={{
            color: "var(--text-secondary)",
            fontSize: "0.85rem",
            margin: 0,
            lineHeight: "1.5"
          }}>
            {AppText.TransactionNew.SuccessDesc}
          </p>
        </div>

        <div style={{
          padding: "1.5rem",
          background: "linear-gradient(135deg, rgba(250, 112, 154, 0.05) 0%, rgba(254, 225, 64, 0.05) 100%)",
          borderRadius: "var(--radius-lg)",
          border: "1px solid rgba(250, 112, 154, 0.2)"
        }}>
          <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>⏳</div>
          <h4 style={{
            fontSize: "0.9rem",
            marginBottom: "0.5rem",
            color: "var(--text)",
            fontWeight: "700"
          }}>
            {AppText.TransactionNew.PendingTitle}
          </h4>
          <p style={{
            color: "var(--text-secondary)",
            fontSize: "0.85rem",
            margin: 0,
            lineHeight: "1.5"
          }}>
            {AppText.TransactionNew.PendingDesc}
          </p>
        </div>

        <div style={{
          padding: "1.5rem",
          background: "linear-gradient(135deg, rgba(245, 87, 108, 0.05) 0%, rgba(250, 112, 154, 0.05) 100%)",
          borderRadius: "var(--radius-lg)",
          border: "1px solid rgba(245, 87, 108, 0.2)"
        }}>
          <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>❌</div>
          <h4 style={{
            fontSize: "0.9rem",
            marginBottom: "0.5rem",
            color: "var(--text)",
            fontWeight: "700"
          }}>
            {AppText.TransactionNew.FailedTitle}
          </h4>
          <p style={{
            color: "var(--text-secondary)",
            fontSize: "0.85rem",
            margin: 0,
            lineHeight: "1.5"
          }}>
            {AppText.TransactionNew.FailedDesc}
          </p>
        </div>
      </div>

      {/* Help Section */}
      <div style={{
        marginTop: "2rem",
        padding: "1.5rem",
        background: "linear-gradient(135deg, rgba(79, 172, 254, 0.05) 0%, rgba(0, 242, 254, 0.05) 100%)",
        borderRadius: "var(--radius-lg)",
        border: "1px solid rgba(79, 172, 254, 0.2)"
      }}>
        <div style={{
          display: "flex",
          alignItems: "start",
          gap: "1rem"
        }}>
          <span style={{ fontSize: "2rem" }}>💡</span>
          <div>
            <h3 style={{
              fontSize: "1.1rem",
              marginBottom: "0.5rem",
              color: "var(--text)"
            }}>
              {AppText.TransactionNew.QuickTipTitle}
            </h3>
            <p style={{
              color: "var(--text-secondary)",
              fontSize: "0.95rem",
              margin: 0,
              lineHeight: "1.6"
            }}>
              {AppText.TransactionNew.QuickTipDesc}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
