import { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageSquare, Youtube } from "lucide-react";
import { FaDiscord } from "react-icons/fa";
import { FormField } from "@/components/FormField";
import { useToast } from "@/hooks/use-toast";
import { SITE, buildWhatsAppUrl } from "@/data/site";
import profileImg from "@/assets/assetsabout.jpg";
import {
  anticipationMotionProps,
  triggerAnticipationRelease,
} from "@/lib/buttonMotion";

export default function Contact() {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }

    const url = buildWhatsAppUrl(
      `Hello, my name is ${name.trim()}\nMy email is ${email.trim()}\nMessage: ${message.trim()}`
    );
    window.open(url, "_blank", "noopener,noreferrer");

    toast({
      title: "Opening WhatsApp...",
      description: "Redirecting you to send your message directly.",
    });
  };

  const handleEmailClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(SITE.email);
    toast({
      title: "Email Copied!",
      description: `${SITE.email} copied to clipboard.`,
    });
    window.location.href = `mailto:${SITE.email}`;
  };

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <header className="max-w-2xl mb-14">
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--ink-muted)] mb-2">
            Contact
          </p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-[var(--ink-primary)] mb-4">
            Start a project
          </h1>
          <p className="text-[var(--ink-secondary)] text-base sm:text-lg">
            Tell me what you&apos;re building and I&apos;ll get back to you within a day.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-5">
              <h2 className="text-xl font-heading font-bold text-[var(--ink-primary)]">
                Direct Channels
              </h2>

              <a
                href={SITE.phoneHref}
                {...anticipationMotionProps}
                className="btn-tactile-desktop flex items-start gap-3.5 p-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
              >
                <Phone className="w-4 h-4 mt-1 text-[var(--ink-secondary)] shrink-0" />
                <div>
                  <p className="text-xs text-[var(--ink-muted)]">Phone</p>
                  <p className="text-sm font-semibold text-[var(--ink-primary)]">
                    {SITE.phone}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${SITE.email}`}
                onPointerEnter={anticipationMotionProps.onPointerEnter}
                onPointerLeave={anticipationMotionProps.onPointerLeave}
                onPointerDown={anticipationMotionProps.onPointerDown}
                onPointerCancel={anticipationMotionProps.onPointerCancel}
                onClick={(e) => {
                  triggerAnticipationRelease(e.currentTarget);
                  handleEmailClick(e);
                }}
                className="btn-tactile-desktop flex items-start gap-3.5 p-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
              >
                <Mail className="w-4 h-4 mt-1 text-[var(--ink-secondary)] shrink-0" />
                <div>
                  <p className="text-xs text-[var(--ink-muted)]">Email (click to copy)</p>
                  <p className="text-sm font-semibold text-[var(--ink-primary)] break-all">
                    {SITE.email}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3.5 p-3">
                <MapPin className="w-4 h-4 mt-1 text-[var(--ink-secondary)] shrink-0" />
                <div>
                  <p className="text-xs text-[var(--ink-muted)]">Location</p>
                  <p className="text-sm font-semibold text-[var(--ink-primary)]">
                    {SITE.location}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-2.5">
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...anticipationMotionProps}
                  className="pill-cta-secondary text-xs py-2 px-4 cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
                <a
                  href={SITE.discordUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...anticipationMotionProps}
                  className="pill-cta-secondary text-xs py-2 px-4 cursor-pointer"
                >
                  <FaDiscord className="w-3.5 h-3.5" />
                  Discord
                </a>
                <a
                  href={SITE.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...anticipationMotionProps}
                  className="pill-cta-secondary text-xs py-2 px-4 cursor-pointer"
                >
                  <Youtube className="w-3.5 h-3.5" />
                  YouTube
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <img
                src={profileImg}
                alt={SITE.owner}
                loading="lazy"
                className="w-16 h-16 rounded-full object-cover object-top shrink-0"
              />
              <div>
                <p className="text-sm font-bold text-[var(--ink-primary)]">{SITE.owner}</p>
                <p className="text-xs text-[var(--ink-secondary)]">
                  {SITE.brand} · Available for new work
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-2xl bg-[#1b2226] text-[#f2f4f7] border border-white/10 shadow-xl">
              <h2 className="text-2xl font-heading font-bold mb-1.5">
                Send a message
              </h2>
              <p className="text-xs text-[#9aa5b0] mb-6">
                Fields marked * are required. Submits directly via WhatsApp.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <FormField
                  label="Your Name"
                  name="name"
                  value={name}
                  onChange={setName}
                  placeholder="John Doe"
                  autoComplete="name"
                  errorText="Please enter your name."
                />

                <FormField
                  label="Email Address"
                  name="email"
                  type="email"
                  value={email}
                  onChange={setEmail}
                  placeholder="you@example.com"
                  hint="Format: you@example.com"
                  autoComplete="email"
                  errorText="Enter an email address in the format you@example.com."
                />

                <FormField
                  label="Project Details"
                  name="message"
                  type="textarea"
                  value={message}
                  onChange={setMessage}
                  placeholder="Tell me about your website, video edit, or thumbnail project..."
                  errorText="Please describe your project before sending."
                />

                <button
                  type="submit"
                  {...anticipationMotionProps}
                  className="btn-tactile-desktop inline-flex items-center justify-center gap-2.5 w-full py-3.5 px-6 rounded-full bg-[#f4f1ea] text-[#181a1f] font-semibold text-sm hover:opacity-95 cursor-pointer shadow-lg"
                >
                  <span>Send via WhatsApp</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
