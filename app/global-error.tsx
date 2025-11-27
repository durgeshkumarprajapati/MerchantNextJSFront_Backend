"use client";

import { AppText } from "@/lib/constants";

export default function GlobalError({
    error,
    reset
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <html>
            <body>
                <div style={{ padding: "2rem", textAlign: "center", fontFamily: "system-ui" }}>
                    <h2>{AppText.Error.Title}</h2>
                    <button onClick={() => reset()}>{AppText.Error.TryAgain}</button>
                </div>
            </body>
        </html>
    );
}
