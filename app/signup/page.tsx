"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import AuthShell from "@/components/auth/AuthShell";
import TextField from "@/components/auth/TextField";
import { AuthDivider, SocialButtons } from "@/components/auth/SocialButtons";
import Button from "@/components/ui/Button";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface Errors {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
}

export default function SignupPage() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [errors, setErrors] = useState<Errors>({});

  const set = (key: keyof typeof form) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (form.name.trim().length < 2) next.name = "Tell us your name";
    if (!EMAIL_RE.test(form.email)) next.email = "Enter a valid email address";
    if (form.phone.replace(/\D/g, "").length < 9) next.phone = "Enter a valid phone number";
    if (form.password.length < 6) next.password = "Use at least 6 characters";
    setErrors(next);
    if (Object.keys(next).length) return;
    signIn({ name: form.name.trim(), email: form.email });
    router.push("/");
  };

  const social = (provider: string) => {
    signIn({ name: `${provider} User`, email: `user@${provider.toLowerCase()}.com` });
    router.push("/");
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join Ella's Kitchen — cook, shop and get ingredients in one basket."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-wm-blue hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-4">
        <TextField
          label="Full name"
          name="name"
          value={form.name}
          onChange={set("name")}
          error={errors.name}
          placeholder="Ama Mensah"
          autoComplete="name"
        />
        <TextField
          label="Email address"
          type="email"
          name="email"
          value={form.email}
          onChange={set("email")}
          error={errors.email}
          placeholder="you@example.com"
          autoComplete="email"
        />
        <TextField
          label="Phone number"
          name="phone"
          value={form.phone}
          onChange={set("phone")}
          error={errors.phone}
          placeholder="024 000 0000"
          autoComplete="tel"
        />
        <TextField
          label="Password"
          type="password"
          name="password"
          value={form.password}
          onChange={set("password")}
          error={errors.password}
          placeholder="At least 6 characters"
          autoComplete="new-password"
        />
        <Button full size="lg" type="submit">
          Create account
        </Button>
        <p className="text-center text-[11px] text-wm-muted">
          By continuing you agree to Ella&apos;s Kitchen Terms &amp; Privacy Policy.
        </p>
      </form>

      <AuthDivider />
      <SocialButtons onContinue={social} />
    </AuthShell>
  );
}
