"use client";
import { useState } from "react";
import Reveal from "./Reveal";

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

function validate({ name, email, message }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = "Tell us your name (at least 2 letters).";
  if (!emailOk(email)) errors.email = "Enter an email like you@company.com.";
  if (message.trim().length < 10) errors.message = "Add a few more words so we know what you need (10+ characters).";
  return errors;
}

const inputClass = "mt-1.5 w-full rounded-xl border border-line bg-bg px-4 py-3 outline-none focus:border-cobalt";

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">{label}</label>
      {children}
      {error && <p id={`${id}-err`} className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus("sending");
    // no backend yet: swap this timeout for a fetch to an API route or form service
    await new Promise((r) => setTimeout(r, 900));
    setStatus("sent");
    setForm({ name: "", email: "", message: "" });
  };

  const aria = (key) => ({ "aria-invalid": !!errors[key], "aria-describedby": errors[key] ? `${key}-err` : undefined });

  return (
    <section id="contact" className="scroll-mt-16 px-5 py-20">
      <div className="mx-auto grid max-w-6xl gap-10 rounded-[2rem] bg-moss p-8 text-white sm:p-14 md:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Got something to build? Tell us about it.
          </h2>
          <p className="mt-4 max-w-sm text-white/80">
            Two or three sentences is plenty. We reply within two working days.
          </p>
        </Reveal>

        <Reveal delay={100}>
          {status === "sent" ? (
            <div role="status" className="rounded-2xl bg-butter p-8 text-[#10231c]">
              <p className="font-display text-2xl font-bold">Message sent.</p>
              <p className="mt-2">Thanks for writing. We will reply within two working days.</p>
              <button onClick={() => setStatus("idle")} className="mt-5 font-semibold underline">
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-2xl bg-bg p-6 text-fg sm:p-8">
              <Field id="name" label="Name" error={errors.name}>
                <input id="name" name="name" value={form.name} onChange={onChange} autoComplete="name" className={inputClass} {...aria("name")} />
              </Field>
              <Field id="email" label="Email" error={errors.email}>
                <input id="email" name="email" type="email" value={form.email} onChange={onChange} autoComplete="email" className={inputClass} {...aria("email")} />
              </Field>
              <Field id="message" label="Message" error={errors.message}>
                <textarea id="message" name="message" rows={4} value={form.message} onChange={onChange} className={inputClass} {...aria("message")} />
              </Field>
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-full bg-cobalt py-3.5 font-semibold text-white hover:brightness-110 disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Send message"}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
