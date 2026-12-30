import { MapPin, Clock } from "lucide-react";

const ContactInfo = ({ CONTACT_CHANNELS }) => {
  return (
              <div className="space-y-4 lg:col-span-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                Contact
              </p>
              <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink">
                Talk to us
              </h2>
            </div>

            <div className="space-y-3">
              {CONTACT_CHANNELS.map((ch) => {
                const Icon = ch.icon;
                return (
                  <a
                    key={ch.label}
                    href={ch.href}
                    target={ch.href.startsWith("http") ? "_blank" : undefined}
                    rel={ch.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-3 rounded-2xl border border-ink-line bg-surface p-4 transition hover:border-ink/20"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink/5 text-ink">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-ink-faint">{ch.label}</p>
                      <p className="truncate text-sm font-medium text-ink">
                        {ch.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            <div className="rounded-2xl border border-ink-line bg-surface p-4">
              <div className="flex items-center gap-2 text-ink">
                <MapPin className="h-4 w-4" />
                <p className="text-sm font-semibold">Location</p>
              </div>
              <p className="mt-2 text-sm text-ink-soft">Kano, Nigeria 🇳🇬</p>
              <div className="mt-3 flex items-center gap-2 text-xs text-ink-faint">
                <Clock className="h-3.5 w-3.5" />
                Typical response time: 1–2 business days
              </div>
            </div>
          </div>
  )
}

export default ContactInfo;