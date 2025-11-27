'use client';

import { TransactionStatus, TransactionStatusLabels, AppText } from "@/lib/constants";

interface StylishFilterFormProps {
    baseUrl: string;
    status?: string;
    fromStr?: string;
    toStr?: string;
    limit: number;
}

export default function StylishFilterForm({
    baseUrl,
    status,
    fromStr,
    toStr,
    limit
}: StylishFilterFormProps) {
    return (
        <form method="GET" action={baseUrl} style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1.5rem"
        }}>
            {/* Status Select */}
            <div>
                <label className="label" style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    fontSize: "0.95rem",
                    fontWeight: "700",
                    color: "var(--text-primary)",
                    marginBottom: "0.5rem"
                }}>
                    <span style={{
                        fontSize: "1.2rem",
                        filter: "drop-shadow(0 2px 4px rgba(79, 172, 254, 0.3))"
                    }}>📊</span>
                    Status
                </label>
                <select
                    name="status"
                    defaultValue={status ?? ""}
                    className="input"
                    style={{
                        background: "linear-gradient(135deg, rgba(79, 172, 254, 0.05) 0%, rgba(0, 242, 254, 0.05) 100%)",
                        border: "2px solid rgba(79, 172, 254, 0.2)",
                        borderRadius: "var(--radius-md)",
                        padding: "0.875rem 1rem",
                        fontSize: "1rem",
                        fontWeight: "600",
                        color: "var(--text-primary)",
                        cursor: "pointer",
                        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                        fontFamily: "'Inter', -apple-system, sans-serif"
                    }}
                    onMouseOver={(e) => {
                        e.currentTarget.style.borderColor = "rgba(79, 172, 254, 0.5)";
                        e.currentTarget.style.background = "linear-gradient(135deg, rgba(79, 172, 254, 0.1) 0%, rgba(0, 242, 254, 0.1) 100%)";
                        e.currentTarget.style.transform = "translateY(-2px)";
                        e.currentTarget.style.boxShadow = "0 8px 20px rgba(79, 172, 254, 0.15)";
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.borderColor = "rgba(79, 172, 254, 0.2)";
                        e.currentTarget.style.background = "linear-gradient(135deg, rgba(79, 172, 254, 0.05) 0%, rgba(0, 242, 254, 0.05) 100%)";
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow = "none";
                    }}
                    onFocus={(e) => {
                        e.currentTarget.style.borderColor = "rgba(79, 172, 254, 0.8)";
                        e.currentTarget.style.background = "linear-gradient(135deg, rgba(79, 172, 254, 0.12) 0%, rgba(0, 242, 254, 0.12) 100%)";
                        e.currentTarget.style.boxShadow = "0 0 0 4px rgba(79, 172, 254, 0.1), 0 8px 20px rgba(79, 172, 254, 0.2)";
                    }}
                    onBlur={(e) => {
                        e.currentTarget.style.borderColor = "rgba(79, 172, 254, 0.2)";
                        e.currentTarget.style.background = "linear-gradient(135deg, rgba(79, 172, 254, 0.05) 0%, rgba(0, 242, 254, 0.05) 100%)";
                        e.currentTarget.style.boxShadow = "none";
                    }}
                >
                    <option value="">{AppText.Common.AllStatuses}</option>
                    <option value={TransactionStatus.SUCCESS}>{TransactionStatusLabels[TransactionStatus.SUCCESS]}</option>
                    <option value={TransactionStatus.FAILED}>{TransactionStatusLabels[TransactionStatus.FAILED]}</option>
                    <option value={TransactionStatus.PENDING}>{TransactionStatusLabels[TransactionStatus.PENDING]}</option>
                </select>
            </div>

            {/* From Date */}
            <div>
                <label className="label" style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    fontSize: "0.95rem",
                    fontWeight: "700",
                    color: "var(--text-primary)",
                    marginBottom: "0.5rem"
                }}>
                    <span style={{
                        fontSize: "1.2rem",
                        filter: "drop-shadow(0 2px 4px rgba(102, 126, 234, 0.3))"
                    }}>📅</span>
                    From Date
                </label>
                <input
                    type="date"
                    name="from"
                    defaultValue={fromStr ?? ""}
                    className="input"
                    style={{
                        background: "linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)",
                        border: "2px solid rgba(102, 126, 234, 0.2)",
                        borderRadius: "var(--radius-md)",
                        padding: "0.875rem 1rem",
                        fontSize: "1rem",
                        fontWeight: "600",
                        color: "var(--text-primary)",
                        cursor: "pointer",
                        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                        fontFamily: "'Inter', -apple-system, sans-serif"
                    }}
                    onMouseOver={(e) => {
                        e.currentTarget.style.borderColor = "rgba(102, 126, 234, 0.5)";
                        e.currentTarget.style.background = "linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)";
                        e.currentTarget.style.transform = "translateY(-2px)";
                        e.currentTarget.style.boxShadow = "0 8px 20px rgba(102, 126, 234, 0.15)";
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.borderColor = "rgba(102, 126, 234, 0.2)";
                        e.currentTarget.style.background = "linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)";
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow = "none";
                    }}
                    onFocus={(e) => {
                        e.currentTarget.style.borderColor = "rgba(102, 126, 234, 0.8)";
                        e.currentTarget.style.background = "linear-gradient(135deg, rgba(102, 126, 234, 0.12) 0%, rgba(118, 75, 162, 0.12) 100%)";
                        e.currentTarget.style.boxShadow = "0 0 0 4px rgba(102, 126, 234, 0.1), 0 8px 20px rgba(102, 126, 234, 0.2)";
                    }}
                    onBlur={(e) => {
                        e.currentTarget.style.borderColor = "rgba(102, 126, 234, 0.2)";
                        e.currentTarget.style.background = "linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)";
                        e.currentTarget.style.boxShadow = "none";
                    }}
                />
            </div>

            {/* To Date */}
            <div>
                <label className="label" style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    fontSize: "0.95rem",
                    fontWeight: "700",
                    color: "var(--text-primary)",
                    marginBottom: "0.5rem"
                }}>
                    <span style={{
                        fontSize: "1.2rem",
                        filter: "drop-shadow(0 2px 4px rgba(118, 75, 162, 0.3))"
                    }}>📅</span>
                    To Date
                </label>
                <input
                    type="date"
                    name="to"
                    defaultValue={toStr ?? ""}
                    className="input"
                    style={{
                        background: "linear-gradient(135deg, rgba(118, 75, 162, 0.05) 0%, rgba(245, 87, 108, 0.05) 100%)",
                        border: "2px solid rgba(118, 75, 162, 0.2)",
                        borderRadius: "var(--radius-md)",
                        padding: "0.875rem 1rem",
                        fontSize: "1rem",
                        fontWeight: "600",
                        color: "var(--text-primary)",
                        cursor: "pointer",
                        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                        fontFamily: "'Inter', -apple-system, sans-serif"
                    }}
                    onMouseOver={(e) => {
                        e.currentTarget.style.borderColor = "rgba(118, 75, 162, 0.5)";
                        e.currentTarget.style.background = "linear-gradient(135deg, rgba(118, 75, 162, 0.1) 0%, rgba(245, 87, 108, 0.1) 100%)";
                        e.currentTarget.style.transform = "translateY(-2px)";
                        e.currentTarget.style.boxShadow = "0 8px 20px rgba(118, 75, 162, 0.15)";
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.borderColor = "rgba(118, 75, 162, 0.2)";
                        e.currentTarget.style.background = "linear-gradient(135deg, rgba(118, 75, 162, 0.05) 0%, rgba(245, 87, 108, 0.05) 100%)";
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow = "none";
                    }}
                    onFocus={(e) => {
                        e.currentTarget.style.borderColor = "rgba(118, 75, 162, 0.8)";
                        e.currentTarget.style.background = "linear-gradient(135deg, rgba(118, 75, 162, 0.12) 0%, rgba(245, 87, 108, 0.12) 100%)";
                        e.currentTarget.style.boxShadow = "0 0 0 4px rgba(118, 75, 162, 0.1), 0 8px 20px rgba(118, 75, 162, 0.2)";
                    }}
                    onBlur={(e) => {
                        e.currentTarget.style.borderColor = "rgba(118, 75, 162, 0.2)";
                        e.currentTarget.style.background = "linear-gradient(135deg, rgba(118, 75, 162, 0.05) 0%, rgba(245, 87, 108, 0.05) 100%)";
                        e.currentTarget.style.boxShadow = "none";
                    }}
                />
            </div>

            {/* Results Per Page */}
            <div>
                <label className="label" style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    fontSize: "0.95rem",
                    fontWeight: "700",
                    color: "var(--text-primary)",
                    marginBottom: "0.5rem"
                }}>
                    <span style={{
                        fontSize: "1.2rem",
                        filter: "drop-shadow(0 2px 4px rgba(245, 87, 108, 0.3))"
                    }}>📏</span>
                    Results Per Page
                </label>
                <input
                    type="number"
                    name="limit"
                    defaultValue={String(limit)}
                    className="input"
                    min="1"
                    max="100"
                    style={{
                        background: "linear-gradient(135deg, rgba(245, 87, 108, 0.05) 0%, rgba(250, 112, 154, 0.05) 100%)",
                        border: "2px solid rgba(245, 87, 108, 0.2)",
                        borderRadius: "var(--radius-md)",
                        padding: "0.875rem 1rem",
                        fontSize: "1rem",
                        fontWeight: "600",
                        color: "var(--text-primary)",
                        cursor: "pointer",
                        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                        fontFamily: "'Inter', -apple-system, sans-serif"
                    }}
                    onMouseOver={(e) => {
                        e.currentTarget.style.borderColor = "rgba(245, 87, 108, 0.5)";
                        e.currentTarget.style.background = "linear-gradient(135deg, rgba(245, 87, 108, 0.1) 0%, rgba(250, 112, 154, 0.1) 100%)";
                        e.currentTarget.style.transform = "translateY(-2px)";
                        e.currentTarget.style.boxShadow = "0 8px 20px rgba(245, 87, 108, 0.15)";
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.borderColor = "rgba(245, 87, 108, 0.2)";
                        e.currentTarget.style.background = "linear-gradient(135deg, rgba(245, 87, 108, 0.05) 0%, rgba(250, 112, 154, 0.05) 100%)";
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow = "none";
                    }}
                    onFocus={(e) => {
                        e.currentTarget.style.borderColor = "rgba(245, 87, 108, 0.8)";
                        e.currentTarget.style.background = "linear-gradient(135deg, rgba(245, 87, 108, 0.12) 0%, rgba(250, 112, 154, 0.12) 100%)";
                        e.currentTarget.style.boxShadow = "0 0 0 4px rgba(245, 87, 108, 0.1), 0 8px 20px rgba(245, 87, 108, 0.2)";
                    }}
                    onBlur={(e) => {
                        e.currentTarget.style.borderColor = "rgba(245, 87, 108, 0.2)";
                        e.currentTarget.style.background = "linear-gradient(135deg, rgba(245, 87, 108, 0.05) 0%, rgba(250, 112, 154, 0.05) 100%)";
                        e.currentTarget.style.boxShadow = "none";
                    }}
                />
            </div>

            {/* Submit Button */}
            <div style={{ display: "flex", alignItems: "flex-end" }}>
                <button
                    type="submit"
                    className="btn"
                    style={{
                        width: "100%",
                        background: "var(--primary-gradient)",
                        fontWeight: "700",
                        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                        position: "relative",
                        overflow: "hidden"
                    }}
                    onMouseOver={(e) => {
                        e.currentTarget.style.transform = "translateY(-2px) scale(1.02)";
                        e.currentTarget.style.boxShadow = "0 12px 30px rgba(102, 126, 234, 0.3)";
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.transform = "translateY(0) scale(1)";
                        e.currentTarget.style.boxShadow = "none";
                    }}
                >
                    <span style={{ position: "relative", zIndex: 1 }}>
                        {AppText.Common.ApplyFilters}
                    </span>
                </button>
            </div>
        </form>
    );
}
