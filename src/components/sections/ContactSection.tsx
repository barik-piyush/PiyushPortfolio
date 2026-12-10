import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FolderGit2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [githubNotice, setGithubNotice] = useState(false);

  const [senderName, setSenderName] = useState('');
  const [senderTopic, setSenderTopic] = useState('Collaboration / Project Discussion');
  const [messageBody, setMessageBody] = useState('');

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Fallback ignored if clipboard permissions restricted
    }
  };

  const handleComposeMailto = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] ${senderTopic}${senderName ? ` — ${senderName}` : ''}`
    );
    const body = encodeURIComponent(
      messageBody || 'Hello Piyush,\n\nI would like to connect regarding...'
    );
    window.location.href = `mailto:${PORTFOLIO_CONFIG.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[#C5D0DC]/10 bg-[#05080D] pt-24 pb-12 sm:pt-32"
    >
      <div className="pointer-events-none absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-[#1677FF]/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="10"
          eyebrow="Direct Channels"
          title={PORTFOLIO_CONFIG.contact.heading}
          description={PORTFOLIO_CONFIG.contact.supporting}
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Channels & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="space-y-4 lg:col-span-6"
          >
            {/* Email */}
            <div className="surface-panel flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
              <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#43D9FF]/35 bg-[#1677FF]/15 text-[#43D9FF]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono-tech block text-[10px] tracking-[0.2em] text-[#8D9AAA] uppercase">
                    Email
                  </span>
                  <a
                    href={`mailto:${PORTFOLIO_CONFIG.contact.email}`}
                    className="font-display block break-all text-sm font-medium text-[#F5F7FA] transition-colors hover:text-[#43D9FF] sm:text-lg"
                  >
                    {PORTFOLIO_CONFIG.contact.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PORTFOLIO_CONFIG.contact.email, 'email')}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#C5D0DC]/15 px-3 py-1.5 font-mono-tech text-[11px] text-[#C5D0DC] hover:border-[#43D9FF]"
                aria-label="Copy email address"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#43D9FF]" />
                    <span>COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>COPY</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone */}
            <div className="surface-panel flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
              <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#1677FF]/35 bg-[#1677FF]/12 text-[#7FB5FF]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono-tech block text-[10px] tracking-[0.2em] text-[#8D9AAA] uppercase">
                    Phone
                  </span>
                  <a
                    href={PORTFOLIO_CONFIG.contact.phoneHref}
                    className="font-display text-base font-medium text-[#F5F7FA] transition-colors hover:text-[#43D9FF] sm:text-lg"
                  >
                    {PORTFOLIO_CONFIG.contact.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PORTFOLIO_CONFIG.contact.phone, 'phone')}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#C5D0DC]/15 px-3 py-1.5 font-mono-tech text-[11px] text-[#C5D0DC] hover:border-[#43D9FF]"
                aria-label="Copy phone number"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#43D9FF]" />
                    <span>COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>COPY</span>
                  </>
                )}
              </button>
            </div>

            {/* Action CTA Buttons */}
            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <a
                href={`mailto:${PORTFOLIO_CONFIG.contact.email}`}
                className="inline-flex items-center justify-center gap-2 bg-[#1677FF] px-5 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F5F7FA] uppercase transition-all hover:bg-[#2382FF]"
              >
                <Mail className="h-4 w-4" />
                <span>Send Email</span>
              </a>

              <a
                href={PORTFOLIO_CONFIG.contact.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#C5D0DC]/20 bg-[#0A1220] px-5 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F5F7FA] uppercase transition-colors hover:border-[#43D9FF]/60"
              >
                <svg
                  className="h-4 w-4 text-[#43D9FF]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
                <span>LinkedIn · {PORTFOLIO_CONFIG.contact.linkedinLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#8D9AAA]" />
              </a>

              {PORTFOLIO_CONFIG.contact.githubUrl ? (
                <a
                  href={PORTFOLIO_CONFIG.contact.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#C5D0DC]/20 bg-[#0A1220] px-5 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F5F7FA] uppercase transition-colors hover:border-[#43D9FF]/60"
                >
                  <FolderGit2 className="h-4 w-4 text-[#43D9FF]" />
                  <span>GitHub Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#8D9AAA]" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setGithubNotice((v) => !v)}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 border border-dashed border-[#C5D0DC]/25 bg-[#0A1220]/70 px-5 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#C5D0DC] uppercase transition-colors hover:border-[#43D9FF]/60"
                >
                  <FolderGit2 className="h-4 w-4 text-[#8D9AAA]" />
                  <span>GitHub (Placeholder)</span>
                </button>
              )}

              <a
                href={PORTFOLIO_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#C5D0DC]/20 bg-[#0A1220] px-5 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F5F7FA] uppercase transition-colors hover:border-[#43D9FF]/60"
              >
                <svg
                  className="h-4 w-4 text-[#43D9FF]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram · {PORTFOLIO_CONFIG.contact.instagramLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#8D9AAA]" />
              </a>

              <a
                href={PORTFOLIO_CONFIG.identity.resumePath}
                download={PORTFOLIO_CONFIG.identity.resumeFileName}
                className="inline-flex items-center justify-center gap-2 border border-[#43D9FF]/45 bg-[#43D9FF]/10 px-5 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F5F7FA] uppercase transition-colors hover:bg-[#43D9FF]/20 sm:col-span-2"
              >
                <Download className="h-4 w-4 text-[#43D9FF]" />
                <span>Download Resume</span>
              </a>
            </div>

            {githubNotice && (
              <p className="font-mono-tech border-l-2 border-[#43D9FF] bg-[#0A1220] px-4 py-2.5 text-xs text-[#C5D0DC]">
                {PORTFOLIO_CONFIG.contact.githubPlaceholderNote}
              </p>
            )}
          </motion.div>

          {/* Direct Email Composer */}
          <motion.form
            onSubmit={handleComposeMailto}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="surface-panel flex flex-col justify-between p-6 sm:p-8 lg:col-span-6"
          >
            <div>
              <div className="mb-5 flex items-center justify-between border-b border-[#C5D0DC]/12 pb-3">
                <span className="font-mono-tech text-[11px] tracking-[0.2em] text-[#43D9FF] uppercase">
                  Direct Message Dispatch
                </span>
                <span className="font-mono-tech text-[10px] text-[#8D9AAA]">
                  OPENS MAIL CLIENT
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-mono-tech mb-1.5 block text-[10px] tracking-[0.18em] text-[#8D9AAA] uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Name or Organization"
                    className="w-full border border-[#C5D0DC]/15 bg-[#05080D] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder:text-[#8D9AAA]/50 focus:border-[#43D9FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="font-mono-tech mb-1.5 block text-[10px] tracking-[0.18em] text-[#8D9AAA] uppercase"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-topic"
                    type="text"
                    value={senderTopic}
                    onChange={(e) => setSenderTopic(e.target.value)}
                    className="w-full border border-[#C5D0DC]/15 bg-[#05080D] px-3.5 py-2.5 text-sm text-[#F5F7FA] focus:border-[#43D9FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-msg"
                    className="font-mono-tech mb-1.5 block text-[10px] tracking-[0.18em] text-[#8D9AAA] uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    value={messageBody}
                    onChange={(e) => setMessageBody(e.target.value)}
                    placeholder="Share details on a collaboration, security discussion, or engineering role..."
                    className="w-full resize-none border border-[#C5D0DC]/15 bg-[#05080D] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder:text-[#8D9AAA]/50 focus:border-[#43D9FF] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex cursor-pointer items-center justify-center gap-2 border border-[#1677FF] bg-[#1677FF]/20 px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#F5F7FA] uppercase transition-all hover:bg-[#1677FF] hover:shadow-[0_0_26px_-6px_rgba(22,119,255,0.65)]"
            >
              <Send className="h-4 w-4" />
              <span>Compose Email</span>
            </button>
          </motion.form>
        </div>

        {/* Cinematic Footer */}
        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-[#C5D0DC]/12 pt-10 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-lg font-medium text-[#F5F7FA]">
              &ldquo;{PORTFOLIO_CONFIG.footer.quote}&rdquo;
            </p>
            <p className="mt-1.5 font-mono-tech text-xs text-[#8D9AAA]">
              {PORTFOLIO_CONFIG.footer.copyright}
            </p>
          </div>

          <div className="flex items-center gap-4 font-mono-tech text-xs text-[#8D9AAA]">
            <span>{PORTFOLIO_CONFIG.identity.location}</span>
            <span className="h-3 w-[1px] bg-[#C5D0DC]/20" />
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-[#43D9FF] hover:underline"
            >
              BACK TO TOP ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
