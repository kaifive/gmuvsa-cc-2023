import { Section } from "@/components/Section";
import { contact, siteConfig } from "@/lib/show-config";
import { Mail, Globe } from "lucide-react";

// Inline brand SVGs — lucide v1 stripped Instagram/Facebook icons over
// trademark concerns. Inline keeps things zero-dep.
function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

type Item = {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  label: string;
  href: string;
};

export function Contact() {
  const items: Item[] = [
    {
      icon: Mail,
      label: contact.email,
      href: `mailto:${contact.email}?subject=${encodeURIComponent(`Re: ${siteConfig.title}`)}`,
    },
    ...(contact.instagram
      ? [{
          icon: InstagramIcon,
          label: `@${contact.instagram}`,
          href: `https://instagram.com/${contact.instagram}`,
        }]
      : []),
    ...(contact.facebook
      ? [{
          icon: FacebookIcon,
          label: contact.facebook,
          href: `https://facebook.com/${contact.facebook}`,
        }]
      : []),
    ...(contact.website
      ? [{
          icon: Globe,
          label: contact.website.replace(/^https?:\/\//, ""),
          href: contact.website,
        }]
      : []),
  ];

  return (
    <Section id="contact" eyebrow="Stay in Touch" heading="Get in Contact">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-base leading-relaxed text-parchment/80 sm:text-lg">
          For press, alumni inquiries, or to follow what the {siteConfig.orgShort}{" "}
          is working on next — reach out through any of the channels below.
        </p>

        <ul className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {items.map(({ icon: Icon, label, href }) => (
            <li key={href}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group inline-flex items-center gap-3 rounded-full border border-silver/20 bg-void-2 px-6 py-3 text-sm text-bone transition hover:border-mist hover:bg-mist/10"
              >
                <Icon className="h-4 w-4 text-mist transition group-hover:scale-110" />
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
