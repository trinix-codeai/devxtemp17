"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginInput } from "@/lib/validators/auth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { loginThunk } from "@/store/thunks/auth";

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const auth = useAppSelector((state) => state.auth);

  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  });

  async function onSubmit(values: LoginInput): Promise<void> {
    await dispatch(loginThunk(values));
    router.push("/dashboard");
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <Card className="w-full max-w-md">
        <h1 className="font-[var(--font-fraunces)] text-3xl">Welcome back</h1>
        <p className="mt-2 text-sm text-zinc-600">Travel alone. Never lonely.</p>

        <form className="mt-6 space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input
              className="w-full rounded-xl border bg-white px-3 py-2"
              type="email"
              {...form.register("email")}
            />
            <p className="mt-1 text-xs text-red-600">{form.formState.errors.email?.message}</p>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Password</label>
            <input
              className="w-full rounded-xl border bg-white px-3 py-2"
              type="password"
              {...form.register("password")}
            />
            <p className="mt-1 text-xs text-red-600">{form.formState.errors.password?.message}</p>
          </div>

          {auth.error ? <p className="text-sm text-red-600">{auth.error}</p> : null}

          <Button className="w-full" type="submit" disabled={auth.loading}>
            {auth.loading ? "Signing in..." : "Sign in"}
          </Button>
        </form>

        <p className="mt-4 text-sm text-zinc-600">
          New here? <Link className="font-semibold text-sunrise-500" href="/register">Create account</Link>
        </p>
      </Card>
    </main>
  );
}