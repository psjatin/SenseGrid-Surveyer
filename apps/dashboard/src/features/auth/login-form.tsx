"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button, Input, Label } from "@sensegrid/ui";
import { createSupabaseBrowserClient } from "../../lib/supabase/client.js";

const loginSchema = z.object({
  email: z.string().min(1, "Enter your work email.").email("That does not look like an email."),
  password: z.string().min(1, "Enter your password."),
});

type LoginValues = z.infer<typeof loginSchema>;

/**
 * Sign-in form.
 *
 * Signs in against Supabase from the browser so the auth cookies are set on the
 * client, then calls `router.refresh()` — which re-runs middleware and the
 * Server Components with the new session. Without the refresh, the client would
 * navigate while the server still believes the user is signed out.
 */
export function LoginForm({ next }: { next: string }) {
  const router = useRouter();
  const [formError, setFormError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = React.useCallback(
    async (values: LoginValues) => {
      setFormError(null);
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: values.email.trim(),
        password: values.password,
      });

      if (error) {
        // Deliberately generic: distinguishing "no such user" from "wrong
        // password" turns this form into an account-enumeration oracle.
        setFormError(
          error.message === "Invalid login credentials"
            ? "That email and password combination is not recognised."
            : error.message,
        );
        return;
      }

      router.replace(next);
      router.refresh();
    },
    [router, next],
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="email">Work email</Label>
        <Input
          id="email"
          type="email"
          size="lg"
          autoComplete="email"
          autoFocus
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
        />
        {errors.email ? (
          <p id="email-error" className="text-xs text-destructive">
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          size="lg"
          autoComplete="current-password"
          aria-invalid={errors.password ? true : undefined}
          aria-describedby={errors.password ? "password-error" : undefined}
          {...register("password")}
        />
        {errors.password ? (
          <p id="password-error" className="text-xs text-destructive">
            {errors.password.message}
          </p>
        ) : null}
      </div>

      {formError ? (
        // role="alert" so the failure is announced; without it a screen-reader
        // user sees the button re-enable and nothing else.
        <p
          role="alert"
          className="rounded-lg bg-status-critical-soft px-3 py-2 text-xs text-destructive"
        >
          {formError}
        </p>
      ) : null}

      <Button type="submit" size="lg" disabled={isSubmitting} className="mt-1 w-full">
        {isSubmitting ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
