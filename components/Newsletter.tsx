"use client";

import { FormEvent, useState } from "react";

export function Newsletter() {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: form.get("email") }),
      });
      setState(res.ok ? "success" : "error");
      if (res.ok) e.currentTarget.reset();
    } catch {
      setState("error");
    }
  }
  return (
    <form className="newsletter" onSubmit={submit}>
      <div><span className="eyebrow">What’s happenin’ at NOLA</span><h2>Good times, straight to your inbox.</h2></div>
      <label className="newsletter-field"><span className="sr-only">Email address</span><input name="email" type="email" placeholder="Your email address" required /><button disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Join the list"}</button></label>
      {state === "success" && <p className="form-note">You’re on the list.</p>}
      {state === "error" && <p className="form-note">Newsletter endpoint is not configured yet. See README.</p>}
    </form>
  );
}
