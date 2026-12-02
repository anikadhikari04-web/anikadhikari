import { useState } from "react";
import { HelpCircle, Phone, Clock } from "lucide-react";
import { FormField } from "@/components/FormField";
import { useToast } from "@/hooks/use-toast";
import { SITE, buildWhatsAppUrl } from "@/data/site";

export default function Support() {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [problem, setProblem] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }

    const url = buildWhatsAppUrl(
      `SUPPORT REQUEST\nName: ${name.trim()}\nEmail: ${email.trim()}\nIssue: ${problem.trim()}`
    );
    window.open(url, "_blank", "noopener,noreferrer");

    toast({
      title: "Support Request Initiated",
      description: "Redirecting you to WhatsApp Support...",
    });
  };

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <header className="max-w-2xl mb-14">
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--ink-muted)] mb-2">
            Client Helpdesk
          </p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-[var(--ink-primary)] mb-4">
            Support Center
          </h1>
          <p className="text-[var(--ink-secondary)] text-base sm:text-lg">
            Need help with a delivered project or have questions? Submit a ticket below or reach out directly.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-4">
            <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <div className="flex items-center gap-3 mb-2">
                <Phone className="w-4 h-4 text-[var(--ink-secondary)]" />
                <h2 className="font-bold text-sm text-[var(--ink-primary)]">Direct Support</h2>
              </div>
              <a
                href={SITE.phoneHref}
                className="text-sm font-medium text-[var(--ink-primary)] hover:underline block mb-1"
              >
                {SITE.phone}
              </a>
              <p className="text-xs text-[var(--ink-secondary)]">
                Call directly for urgent issues.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="w-4 h-4 text-[var(--ink-secondary)]" />
                <h2 className="font-bold text-sm text-[var(--ink-primary)]">Response Time</h2>
              </div>
              <p className="text-sm font-medium text-[var(--ink-primary)] mb-1">
                Within 24 Hours
              </p>
              <p className="text-xs text-[var(--ink-secondary)]">
                For emails and support tickets.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 p-8 rounded-2xl bg-[#1b2226] text-[#f2f4f7] border border-white/10 shadow-xl">
            <div className="flex items-center gap-2.5 mb-2">
              <HelpCircle className="w-5 h-5 text-[#d4af37]" />
              <h2 className="text-2xl font-heading font-bold">Submit a Ticket</h2>
            </div>
            <p className="text-xs text-[#9aa5b0] mb-6">
              Fields marked * are required.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FormField
                  label="Your Name"
                  name="support-name"
                  value={name}
                  onChange={setName}
                  placeholder="John Doe"
                  autoComplete="name"
                  errorText="Please enter your name."
                />
                <FormField
                  label="Email Address"
                  name="support-email"
                  type="email"
                  value={email}
                  onChange={setEmail}
                  placeholder="you@example.com"
                  hint="Format: you@example.com"
                  autoComplete="email"
                  errorText="Enter an email address in the format you@example.com."
                />
              </div>

              <FormField
                label="Describe the Issue"
                name="support-issue"
                type="textarea"
                value={problem}
                onChange={setProblem}
                placeholder="Please describe the problem or question in detail..."
                errorText="Please describe your issue so we can help."
              />

              <button
                type="submit"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#f4f1ea] text-[#181a1f] font-semibold text-sm hover:opacity-90 transition-opacity cursor-pointer"
              >
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
