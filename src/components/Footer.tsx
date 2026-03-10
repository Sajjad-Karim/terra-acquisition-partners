import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "@/components/Logo";
import { config, formatAddress } from "@/lib/config";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60 bg-muted/30">
      <div className="container-page py-10 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 section-gap">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 bg-card">
                <Logo size="sm" className="h-5 w-5 text-primary" />
              </div>
              <span className="font-serif text-lg font-semibold text-foreground tracking-tight">
                {config.companyName}
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
              {config.businessType} committed to A2P 10DLC compliance. We
              provide transparent, compliant communication services for all our
              clients.
            </p>
            <div className="flex flex-col gap-2.5 text-sm">
              <div className="flex items-start gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border/60 bg-card mt-0.5">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                </div>
                <span className="text-muted-foreground">{formatAddress()}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border/60 bg-card">
                  <Phone className="h-3.5 w-3.5 text-primary" />
                </div>
                <a
                  href={`tel:${config.phoneRaw}`}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  {config.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border/60 bg-card">
                  <Mail className="h-3.5 w-3.5 text-primary" />
                </div>
                <a
                  href={`mailto:${config.email}`}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  {config.email}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm text-foreground">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors inline-block"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/sms-optin"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors inline-block"
                >
                  SMS Opt-in
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors inline-block"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm text-foreground">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors inline-block"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors inline-block"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-5 border-t border-border/60 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-muted-foreground">
            © {currentYear} {config.companyName}. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground px-2.5 py-1 rounded-md border border-border/60 bg-card text-center">
            Technology Solutions Provider committed to A2P 10DLC compliance
          </p>
        </div>
      </div>
    </footer>
  );
}
