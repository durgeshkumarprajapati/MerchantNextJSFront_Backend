import { prisma } from "@/lib/prisma";
import { MerchantCreateSchema } from "@/lib/validation";
import { redirect } from "next/navigation";
import { SubmitButton } from "../../components/SubmitButton";
import Link from "next/link";
import { AppText } from "@/lib/constants";

async function createMerchant(formData: FormData) {
  "use server";

  const name = formData.get("name");
  const email = formData.get("email");

  const parsed = MerchantCreateSchema.safeParse({
    name,
    email
  });

  if (!parsed.success) {
    const params = new URLSearchParams();
    params.set("error", AppText.MerchantNew.ErrorValidationFailed);
    redirect(`/merchant/new?${params.toString()}`);
  }

  try {
    await prisma.merchant.create({
      data: parsed.data
    });
  } catch (e: any) {
    if (e.code === "P2002") {
      const params = new URLSearchParams();
      params.set("error", AppText.MerchantNew.ErrorEmailExists);
      redirect(`/merchant/new?${params.toString()}`);
    }
    throw e;
  }

  redirect("/merchants");
}

interface Props {
  searchParams: { [key: string]: string | string[] | undefined };
}

export default function NewMerchantPage({ searchParams }: Props) {
  const error =
    typeof searchParams.error === "string" ? searchParams.error : undefined;

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      {/* Header */}
      <div style={{ marginBottom: "2rem", textAlign: "center" }}>
        <h2 style={{
          fontSize: "2.5rem",
          marginBottom: "0.75rem",
          background: "var(--primary-gradient)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}>
          {AppText.MerchantNew.Title}
        </h2>
        {/* <p style={{
          color: "var(--text-secondary)",
          fontSize: "1.05rem"
        }}>
          {AppText.MerchantNew.Subtitle}
        </p> */}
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

        <form action={createMerchant} style={{
          display: "flex",
          flexDirection: "column",
          gap: "2rem"
        }}>
          {/* Name Field */}
          <div>
            <label className="label" style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem"
            }}>
              <span style={{ fontSize: "1.2rem" }}>👤</span>
              {AppText.MerchantNew.NameLabel}
            </label>
            <input
              name="name"
              type="text"
              required
              minLength={1}
              maxLength={100}
              className="input"
              placeholder={AppText.MerchantNew.NamePlaceholder}
              autoComplete="organization"
              title="Enter the merchant's full legal name (1-100 characters)"
              style={{
                fontSize: "1rem",
                padding: "1rem"
              }}
            />
            {/* <p style={{
              fontSize: "0.85rem",
              color: "var(--text-light)",
              marginTop: "0.5rem",
              marginBottom: 0
            }}>
              {AppText.MerchantNew.NameHelp}
            </p> */}
          </div>

          {/* Email Field */}
          <div>
            <label className="label" style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem"
            }}>
              <span style={{ fontSize: "1.2rem" }}>📧</span>
              {AppText.MerchantNew.EmailLabel}
            </label>
            <input
              name="email"
              type="email"
              required
              className="input"
              placeholder={AppText.MerchantNew.EmailPlaceholder}
              pattern="^(?=.*[a-zA-Z])[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
              maxLength={100}
              autoComplete="email"
              title="Email must contain at least one letter in the username (e.g., user@example.com, not 12345@example.com)"
              style={{
                fontSize: "1rem",
                padding: "1rem"
              }}
            />
            {/* <p style={{
              fontSize: "0.85rem",
              color: "var(--text-light)",
              marginTop: "0.5rem",
              marginBottom: 0
            }}>
              {AppText.MerchantNew.EmailHelp}
            </p> */}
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
              {AppText.MerchantNew.Cancel}
            </Link>
            <SubmitButton />
          </div>
        </form>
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
              {AppText.MerchantNew.QuickTipTitle}
            </h3>
            <p style={{
              color: "var(--text-secondary)",
              fontSize: "0.95rem",
              margin: 0,
              lineHeight: "1.6"
            }}>
              {AppText.MerchantNew.QuickTipDesc}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
