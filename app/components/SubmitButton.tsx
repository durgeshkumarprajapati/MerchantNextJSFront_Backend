"use client";

import { useFormStatus } from "react-dom";
import { AppText } from "@/lib/constants";

export function SubmitButton() {
    const { pending } = useFormStatus();

    return (
        <button type="submit" disabled={pending} className="btn">
            {pending ? AppText.Components.SubmitButton.Creating : AppText.Components.SubmitButton.CreateMerchant}
        </button>
    );
}
