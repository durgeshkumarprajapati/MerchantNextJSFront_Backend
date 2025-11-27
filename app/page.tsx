import Link from "next/link";
import { AppText } from "@/lib/constants";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <div style={{
        background: "var(--primary-gradient)",
        borderRadius: "var(--radius-xl)",
        padding: "4rem 3rem",
        textAlign: "center",
        marginBottom: "3rem",
        boxShadow: "var(--shadow-lg)",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "200%",
          height: "200%",
          background: "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
          animation: "pulse 4s ease-in-out infinite"
        }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <h1 style={{
            fontSize: "3.5rem",
            marginBottom: "1rem",
            color: "white",
            background: "none",
            WebkitTextFillColor: "white",
            fontWeight: "900",
            letterSpacing: "-1px"
          }}>
            {AppText.HomePage.Title}
          </h1>
          <p style={{
            fontSize: "1.25rem",
            color: "rgba(255, 255, 255, 0.95)",
            marginBottom: "2.5rem",
            maxWidth: "600px",
            margin: "0 auto 2.5rem",
            lineHeight: "1.8"
          }}>
            {AppText.HomePage.Subtitle}
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/merchants" className="btn" style={{
              background: "white",
              color: "var(--primary)",
              padding: "1rem 2rem",
              fontSize: "1.1rem",
              fontWeight: "800",
              boxShadow: "0 4px 20px rgba(0,0,0,0.2)"
            }}>
              {AppText.HomePage.ViewMerchants}
            </Link>
            <Link href="/merchant/new" className="btn" style={{
              background: "rgba(255, 255, 255, 0.2)",
              color: "white",
              border: "2px solid white",
              padding: "1rem 2rem",
              fontSize: "1.1rem",
              fontWeight: "800",
              backdropFilter: "blur(10px)"
            }}>
              {AppText.HomePage.AddMerchant}
            </Link>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "2rem",
        marginBottom: "3rem"
      }}>
        <Link href="/merchants" style={{ textDecoration: "none" }}>
          <div className="card" style={{
            background: "linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)",
            borderLeft: "4px solid var(--primary)",
            cursor: "pointer",
            height: "100%"
          }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>👥</div>
            <h3 style={{
              fontSize: "1.5rem",
              marginBottom: "0.75rem",
              color: "var(--text)"
            }}>
              {AppText.HomePage.Features.ManageMerchants.Title}
            </h3>
            <p style={{
              color: "var(--text-secondary)",
              fontSize: "1rem",
              lineHeight: "1.6",
              margin: 0
            }}>
              {AppText.HomePage.Features.ManageMerchants.Desc}
            </p>
          </div>
        </Link>

        <Link href="/transaction/new" style={{ textDecoration: "none" }}>
          <div className="card" style={{
            background: "linear-gradient(135deg, rgba(245, 87, 108, 0.05) 0%, rgba(250, 112, 154, 0.05) 100%)",
            borderLeft: "4px solid var(--secondary)",
            cursor: "pointer",
            height: "100%"
          }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>💳</div>
            <h3 style={{
              fontSize: "1.5rem",
              marginBottom: "0.75rem",
              color: "var(--text)"
            }}>
              {AppText.HomePage.Features.TrackTransactions.Title}
            </h3>
            <p style={{
              color: "var(--text-secondary)",
              fontSize: "1rem",
              lineHeight: "1.6",
              margin: 0
            }}>
              {AppText.HomePage.Features.TrackTransactions.Desc}
            </p>
          </div>
        </Link>

        <Link href="/api-docs" style={{ textDecoration: "none" }}>
          <div className="card" style={{
            background: "linear-gradient(135deg, rgba(79, 172, 254, 0.05) 0%, rgba(0, 242, 254, 0.05) 100%)",
            borderLeft: "4px solid var(--success)",
            cursor: "pointer",
            height: "100%"
          }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📚</div>
            <h3 style={{
              fontSize: "1.5rem",
              marginBottom: "0.75rem",
              color: "var(--text)"
            }}>
              {AppText.HomePage.Features.ApiDocs.Title}
            </h3>
            <p style={{
              color: "var(--text-secondary)",
              fontSize: "1rem",
              lineHeight: "1.6",
              margin: 0
            }}>
              {AppText.HomePage.Features.ApiDocs.Desc}
            </p>
          </div>
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="card" style={{
        background: "linear-gradient(135deg, rgba(250, 112, 154, 0.05) 0%, rgba(254, 225, 64, 0.05) 100%)",
        textAlign: "center"
      }}>
        <h2 style={{
          fontSize: "2rem",
          marginBottom: "1.5rem"
        }}>
          {AppText.HomePage.GettingStarted.Title}
        </h2>
        <p style={{
          color: "var(--text-secondary)",
          fontSize: "1.1rem",
          marginBottom: "2rem",
          lineHeight: "1.8"
        }}>
          {AppText.HomePage.GettingStarted.Desc}
          <br />
          {AppText.HomePage.GettingStarted.Desc2}
        </p>
        <div style={{
          display: "flex",
          gap: "1.5rem",
          justifyContent: "center",
          flexWrap: "wrap"
        }}>
          <div style={{
            padding: "1.5rem",
            background: "var(--surface)",
            borderRadius: "var(--radius-md)",
            minWidth: "150px",
            boxShadow: "var(--shadow-sm)"
          }}>
            <div style={{
              fontSize: "2.5rem",
              fontWeight: "800",
              background: "var(--primary-gradient)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "0.5rem"
            }}>
              ∞
            </div>
            <div style={{ color: "var(--text-secondary)", fontSize: "0.9rem", fontWeight: "600" }}>
              {AppText.HomePage.GettingStarted.Stats.Unlimited}
            </div>
          </div>
          <div style={{
            padding: "1.5rem",
            background: "var(--surface)",
            borderRadius: "var(--radius-md)",
            minWidth: "150px",
            boxShadow: "var(--shadow-sm)"
          }}>
            <div style={{
              fontSize: "2.5rem",
              fontWeight: "800",
              background: "var(--secondary-gradient)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "0.5rem"
            }}>
              ⚡
            </div>
            <div style={{ color: "var(--text-secondary)", fontSize: "0.9rem", fontWeight: "600" }}>
              {AppText.HomePage.GettingStarted.Stats.RealTime}
            </div>
          </div>
          <div style={{
            padding: "1.5rem",
            background: "var(--surface)",
            borderRadius: "var(--radius-md)",
            minWidth: "150px",
            boxShadow: "var(--shadow-sm)"
          }}>
            <div style={{
              fontSize: "2.5rem",
              fontWeight: "800",
              background: "var(--success-gradient)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "0.5rem"
            }}>
              🔒
            </div>
            <div style={{ color: "var(--text-secondary)", fontSize: "0.9rem", fontWeight: "600" }}>
              {AppText.HomePage.GettingStarted.Stats.Secure}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
