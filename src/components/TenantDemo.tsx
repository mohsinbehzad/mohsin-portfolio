"use client";
import { useState, type FormEvent } from "react";

type Tenant = "tenant-a" | "tenant-b";
type Msg = { tenant: Tenant; text: string };
const tenants: { id: Tenant; name: string }[] = [{ id: "tenant-a", name: "Tenant A" }, { id: "tenant-b", name: "Tenant B" }];

export default function TenantDemo() {
  const [messages, setMessages] = useState<Msg[]>([
    { tenant: "tenant-a", text: "Launch is on Friday" },
    { tenant: "tenant-b", text: "Can everyone see this?" },
  ]);
  const last = messages[messages.length - 1];
  const send = (tenant: Tenant) => (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget, text = String(new FormData(form).get("text")).trim();
    if (!text) return;
    setMessages((m) => [...m, { tenant, text }].slice(-12));
    form.reset();
  };
  return (
    <div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {tenants.map((t) => (
          <section key={t.id} className="flex h-72 flex-col rounded-xl border border-line bg-panel p-4" aria-label={`${t.name} chat`}>
            <h4 className="font-semibold">{t.name}</h4>
            <ul className="my-3 flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden" aria-live="polite">
              {messages.filter((m) => m.tenant === t.id).slice(-4).map((m, i) => (
                <li key={`${m.text}-${i}`} className="w-fit max-w-full rounded-lg rounded-bl-none bg-raised px-3 py-1.5 [overflow-wrap:anywhere]">{m.text}</li>
              ))}
            </ul>
            <form className="flex gap-2" onSubmit={send(t.id)}>
              <input name="text" className="field min-w-0 flex-1" placeholder="Write a message" aria-label={`Message as ${t.name}`} maxLength={60} autoComplete="off" />
              <button className="button-small">Send</button>
            </form>
          </section>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted">
        Last message went to room <code>{last.tenant}:general</code>, so only {tenants.find((t) => t.id === last.tenant)!.name} received it. This is a browser-only model of how QuickChat separates tenants.
      </p>
    </div>
  );
}
