import Link from "next/link";
import { Logo } from "@/components/icons/Logo";
import { Facebook, Instagram, Youtube } from "lucide-react";

const footerLinks = [
  {
    group: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Program", href: "/program" },
      { label: "Pricing", href: "/pricing" },
      { label: "Reviews", href: "/reviews" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    group: "Support",
    links: [
      { label: "FAQ", href: "/pricing#faq" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Privacy Policy", href: "#" },
    ],
  },
];

const socialLinks = [
  { icon: <Facebook className="h-6 w-6" />, href: "#", name: "Facebook" },
  { icon: <Youtube className="h-6 w-6" />, href: "#", name: "YouTube" },
  { icon: <Instagram className="h-6 w-6" />, href: "#", name: "Instagram" },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-primary/5 py-16 mt-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 w-fit">
              <Logo className="h-8 w-8 text-primary" />
              <span className="font-bold text-lg bg-gradient-to-r from-primary to-accent-foreground text-transparent bg-clip-text">
                Ocia
              </span>
            </Link>
            <p className="text-muted-foreground max-w-sm">
              Online speech therapy for all ages, helping you communicate with
              clarity and confidence.
            </p>
          </div>

          {footerLinks.map((group) => (
            <div key={group.group}>
              <h4 className="font-bold font-headline mb-4">{group.group}</h4>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-bold font-headline mb-4">Contact Us</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="mailto:contact@ocia.com" className="hover:text-primary">
                  contact@ocia.com
                </a>
              </li>
              <li>
                <a href="tel:+1234567890" className="hover:text-primary">
                  +1 (234) 567-890
                </a>
              </li>
            </ul>
            <h4 className="font-bold font-headline mt-6 mb-4">Follow Us</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={social.name}
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} Ocia. All rights reserved. |
            HIPAA Compliant
          </p>
        </div>
      </div>
    </footer>
  );
}
