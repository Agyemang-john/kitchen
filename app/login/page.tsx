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

function nameFromEmail(email: string): string {
  return email
    .split("@")[0]
    .replace(/[._]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function LoginPage() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!EMAIL_RE.test(email)) next.email = "Enter a valid email address";
    if (password.length < 6) next.password = "Password must be at least 6 characters";
    setErrors(next);
    if (Object.keys(next).length) return;
    signIn({ name: nameFromEmail(email), email });
    router.push("/");
  };

  const social = (provider: string) => {
    signIn({ name: `${provider} User`, email: `user@${provider.toLowerCase()}.com` });
    router.push("/");
  };

  return (
    <AuthShell
      title="Sign in"
      subtitle="Welcome back to Ella's Kitchen"
      footer={
        <>
          New to Ella&apos;s Kitchen?{" "}
          <Link href="/signup" className="font-semibold text-wm-blue hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-4">
        <TextField
          label="Email address"
          type="email"
          name="email"
          value={email}
          onChange={setEmail}
          error={errors.email}
          placeholder="you@example.com"
          autoComplete="email"
        />
        <TextField
          label="Password"
          type="password"
          name="password"
          value={password}
          onChange={setPassword}
          error={errors.password}
          placeholder="••••••••"
          autoComplete="current-password"
        />
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-wm-muted">
            <input type="checkbox" className="accent-wm-blue" /> Remember me
          </label>
          <a href="#" className="font-semibold text-wm-blue hover:underline">
            Forgot password?
          </a>
        </div>
        <Button full size="lg" type="submit">
          Sign in
        </Button>
      </form>

      <AuthDivider />
      <SocialButtons onContinue={social} />

      <p className="mt-4 text-center text-[11px] text-wm-muted">
        Prototype sign-in — no real account or password is stored on a server.
      </p>
    </AuthShell>
  );
}
