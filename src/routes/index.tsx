import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Zap,
  Shield,
  BarChart3,
  Users,
  Sparkles,
  Filter,
  Clock,
  Star,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { LeadForm } from "@/components/LeadForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LeadDesk Mini — Capture leads, close deals faster" },
      {
        name: "description",
        content:
          "A premium lead capture and CRM mini-suite. Beautiful public form, powerful admin dashboard, INR budgets.",
      },
      { property: "og:title", content: "LeadDesk Mini" },
      {
        property: "og:description",
        content:
          "Capture and manage sales leads with a modern, production-ready dashboard.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="flex min-h-screen flex-col bg-background scroll-smooth">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-brand-soft via-background to-accent/40" />
          <div className="pointer-events-none absolute -top-24 -right-24 -z-10 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 -z-10 h-96 w-96 rounded-full bg-accent/40 blur-3xl" />

          <div className="container mx-auto grid gap-12 px-4 py-16 md:grid-cols-2 md:py-24">
            <div className="flex flex-col justify-center animate-fade-in">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
                Trusted by growing teams across India
              </span>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                Turn interest into{" "}
                <span className="bg-gradient-to-r from-primary to-accent-foreground bg-clip-text text-transparent">
                  qualified leads
                </span>
                .
              </h1>
              <p className="mt-4 max-w-lg text-base text-muted-foreground sm:text-lg">
                LeadDesk Mini gives your team a beautiful public form and a
                focused admin dashboard to triage every new opportunity — with
                budgets in ₹ INR out of the box.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#lead-form"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-accent-foreground px-5 py-3 text-sm font-semibold text-primary-foreground shadow-md transition-transform hover:scale-105"
                >
                  Get started free <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  See features
                </a>
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <MiniFeature
                  icon={<Zap className="h-5 w-5" />}
                  title="Fast intake"
                  desc="Validated public form"
                />
                <MiniFeature
                  icon={<Shield className="h-5 w-5" />}
                  title="Secure"
                  desc="Auth-gated admin"
                />
                <MiniFeature
                  icon={<BarChart3 className="h-5 w-5" />}
                  title="Insights"
                  desc="Status at a glance"
                />
              </div>
            </div>

            <div id="lead-form" className="animate-fade-in md:pt-4">
              <div className="mb-4">
                <h2 className="text-2xl font-semibold tracking-tight">
                  Get in touch
                </h2>
                <p className="text-sm text-muted-foreground">
                  Tell us about your project — we typically reply within one
                  business day.
                </p>
              </div>
              <LeadForm />
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-b border-border bg-card">
          <div className="container mx-auto grid grid-cols-2 gap-6 px-4 py-12 md:grid-cols-4">
            <Stat value="12,400+" label="Leads managed" />
            <Stat value="98%" label="Client satisfaction" />
            <Stat value="< 4h" label="Avg. response time" />
            <Stat value="150+" label="Teams onboarded" />
          </div>
        </section>

        {/* Features */}
        <section id="features" className="container mx-auto px-4 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Everything you need to close faster
            </h2>
            <p className="mt-3 text-muted-foreground">
              Purpose-built for lean teams that want a polished CRM without the
              bloat.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={<Sparkles className="h-5 w-5" />}
              title="Beautiful public form"
              desc="Zod-validated fields, INR budget dropdown and instant confirmations."
            />
            <FeatureCard
              icon={<Shield className="h-5 w-5" />}
              title="Secure admin"
              desc="Auth-gated dashboard powered by row-level security policies."
            />
            <FeatureCard
              icon={<Filter className="h-5 w-5" />}
              title="Smart filters"
              desc="Search by name or email and filter by pipeline status instantly."
            />
            <FeatureCard
              icon={<BarChart3 className="h-5 w-5" />}
              title="Overview cards"
              desc="Total, new, contacted and closed — always visible at a glance."
            />
            <FeatureCard
              icon={<Clock className="h-5 w-5" />}
              title="Realtime updates"
              desc="Inline status changes with optimistic UI and toast feedback."
            />
            <FeatureCard
              icon={<Users className="h-5 w-5" />}
              title="Built for teams"
              desc="First admin is auto-provisioned. Add more with role-based access."
            />
          </div>
        </section>

        {/* Testimonials */}
        <section className="border-y border-border bg-secondary/40 py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Loved by modern teams
              </h2>
              <p className="mt-3 text-muted-foreground">
                Startups and agencies use LeadDesk Mini to stay on top of every
                enquiry.
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <Testimonial
                quote="Replaced our messy spreadsheet in an afternoon. The INR budgets and clean dashboard just work."
                name="Ananya Rao"
                role="Founder, Northline Studio"
              />
              <Testimonial
                quote="Our sales team finally has one place to triage leads. Response times dropped by 60%."
                name="Rohan Mehta"
                role="Head of Growth, Kaya Labs"
              />
              <Testimonial
                quote="The polish of a premium CRM at a fraction of the effort. It's exactly what we needed."
                name="Kabir Singh"
                role="Ops Lead, Brightpath"
              />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="container mx-auto px-4 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-3 text-muted-foreground">
              Everything you need to know before getting started.
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-3xl">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="q1">
                <AccordionTrigger>How do budgets work?</AccordionTrigger>
                <AccordionContent>
                  Leads pick from five INR ranges: less than ₹15,000, ₹15,000 –
                  ₹25,000, ₹25,000 – ₹50,000, ₹50,000 – ₹1,00,000 and more than
                  ₹1,00,000. Values are formatted in the Indian numbering system.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="q2">
                <AccordionTrigger>Who becomes the admin?</AccordionTrigger>
                <AccordionContent>
                  The first user to sign up is automatically promoted to admin.
                  You can add more admins from the database using the user_roles
                  table.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="q3">
                <AccordionTrigger>Is my data secure?</AccordionTrigger>
                <AccordionContent>
                  Yes. Every table is protected by row-level security and only
                  authenticated admins can read or update leads.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="q4">
                <AccordionTrigger>Can I deploy this myself?</AccordionTrigger>
                <AccordionContent>
                  Absolutely. LeadDesk Mini runs on Vite, TanStack Start and a
                  managed Postgres backend — deploy in a few clicks.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function MiniFeature({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card/80 p-4 backdrop-blur transition-transform hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-soft text-primary">
        {icon}
      </div>
      <div className="mt-3 text-sm font-semibold">{title}</div>
      <div className="text-xs text-muted-foreground">{desc}</div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="group rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent-foreground text-primary-foreground shadow-sm transition-transform group-hover:scale-110">
        {icon}
      </div>
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="bg-gradient-to-r from-primary to-accent-foreground bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
        {value}
      </div>
      <div className="mt-1 text-sm text-muted-foreground">{label}</div>
    </div>
  );
}

function Testimonial({
  quote,
  name,
  role,
}: {
  quote: string;
  name: string;
  role: string;
}) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="flex gap-0.5 text-warning">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <blockquote className="mt-3 flex-1 text-sm text-foreground">
        “{quote}”
      </blockquote>
      <figcaption className="mt-4 border-t border-border pt-4">
        <div className="text-sm font-semibold">{name}</div>
        <div className="text-xs text-muted-foreground">{role}</div>
      </figcaption>
    </figure>
  );
}
