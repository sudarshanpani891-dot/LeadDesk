import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, LogIn } from "lucide-react";
import { toast } from "sonner";

import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — LeadDesk Mini" },
      { name: "description", content: "Admin login for LeadDesk Mini." },
      { property: "og:title", content: "Sign in — LeadDesk Mini" },
      { property: "og:description", content: "Admin login for LeadDesk Mini." },
    ],
  }),
  component: LoginPage,
});

const schema = z.object({
  email: z.string().trim().email("Enter a valid email").max(255),
  password: z.string().min(6, "Password must be at least 6 characters").max(72),
});
type Values = z.infer<typeof schema>;

function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/admin", replace: true });
    });
  }, [navigate]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  const onSubmit = async (v: Values) => {
    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword(v);
      if (error) return toast.error("Sign in failed", { description: error.message });
      toast.success("Welcome back");
      navigate({ to: "/admin", replace: true });
    } else {
      const { error } = await supabase.auth.signUp({
        email: v.email,
        password: v.password,
        options: { emailRedirectTo: `${window.location.origin}/admin` },
      });
      if (error) return toast.error("Sign up failed", { description: error.message });
      toast.success("Account created", {
        description: "Check your email if confirmation is required.",
      });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-secondary/40">
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="mb-6 text-center">
            <Link to="/" className="text-2xl font-bold text-foreground">
              LeadDesk<span className="text-primary">Mini</span>
            </Link>
            <p className="mt-1 text-sm text-muted-foreground">
              Admin access to your dashboard
            </p>
          </div>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4 rounded-xl border border-border bg-card p-6 shadow-sm"
            noValidate
          >
            <h1 className="text-xl font-semibold">
              {mode === "signin" ? "Sign in" : "Create admin account"}
            </h1>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" {...register("email")} />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" {...register("password")} />
              {errors.password && (
                <p className="text-xs text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <LogIn className="mr-2 h-4 w-4" />
              )}
              {mode === "signin" ? "Sign in" : "Sign up"}
            </Button>
            <div className="pt-2 text-center text-xs text-muted-foreground">
              {mode === "signin" ? (
                <button
                  type="button"
                  onClick={() => setMode("signup")}
                  className="hover:text-foreground hover:underline"
                >
                  Need an account? Sign up (first user becomes admin)
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setMode("signin")}
                  className="hover:text-foreground hover:underline"
                >
                  Already have an account? Sign in
                </button>
              )}
            </div>
          </form>
          <div className="mt-6 text-center">
            <Link
              to="/"
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              ← Back to home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
