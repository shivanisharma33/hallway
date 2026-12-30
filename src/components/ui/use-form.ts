"use client";

import { useState, type FormEvent } from "react";

type State = { status: "idle" | "sending" | "sent" | "error"; message: string };

/** Posts a form to /api/forms and reports what really happened. */
export function useForm(kind: string, success: string) {
  const [state, setState] = useState<State>({ status: "idle", message: "" });
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ status: "sending", message: "" });
    try {
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, ...Object.fromEntries(new FormData(form)) }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error);
      form.reset();
      setState({ status: "sent", message: success });
    } catch (err) {
      setState({ status: "error", message: (err instanceof Error && err.message) || "Something went wrong. Please try again." });
    }
  }
  return { ...state, onSubmit };
}
