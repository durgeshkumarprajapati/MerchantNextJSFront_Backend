"use client";

import { useEffect } from "react";
import { AppText } from "@/lib/constants";

export default function Error({
    error,
    reset
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="card" style={{ maxWidth: "480px", margin: "2rem auto", textAlign: "center" }}>
            <h2 style={{ color: "var(--error)", marginBottom: "1rem" }}>{AppText.Error.Title}</h2>
            <p style={{ marginBottom: "1.5rem", color: "var(--text-secondary)" }}>
                {error.message || AppText.Error.DefaultMessage}
            </p>
            <button
                onClick={() => reset()}
                className="btn"
            >
                {AppText.Error.TryAgain}
            </button>
        </div>
    );
}
