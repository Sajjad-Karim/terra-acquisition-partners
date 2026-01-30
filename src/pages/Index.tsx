import { Link } from "react-router-dom";
import {
  Building2,
  MessageSquare,
  Shield,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import { config, formatFullAddress } from "@/lib/config";

const features = [
  {
    icon: MessageSquare,
    title: "SMS Updates",
    description:
      "Receive timely notifications about land acquisition opportunities directly to your phone.",
  },
  {
    icon: Shield,
    title: "A2P 10DLC Compliant",
    description:
      "Our messaging services follow all industry regulations and best practices.",
  },
  {
    icon: Building2,
    title: "Professional Service",
    description:
      "Trusted land acquisition services with transparent communication.",
  },
];

const benefits = [
  "Exclusive property opportunities",
  "Market updates and insights",
  "Quick response to inquiries",
  "Transparent communication",
];

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-background py-10 sm:py-14">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-2 section-gap items-center">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card px-2.5 py-1 text-xs font-medium text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Transparent, compliant communication
              </div>
              <div className="space-y-3">
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-foreground tracking-tight">
                  {config.companyName}
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
                  Your trusted partner in {config.industry.toLowerCase()}. We
                  connect landowners with opportunities through transparent,
                  compliant communication.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  asChild
                  size="default"
                  className="bg-primary text-primary-foreground hover:bg-primary-dark font-medium"
                >
                  <Link to="/sms-optin">
                    Get SMS Updates
                    <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="default"
                  className="border-border text-foreground hover:bg-muted/80 font-medium"
                >
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                <span className="rounded-full bg-muted/80 px-3 py-1.5 border border-border/50">
                  A2P 10DLC compliant
                </span>
                <span className="rounded-full bg-muted/80 px-3 py-1.5 border border-border/50">
                  Land acquisition experts
                </span>
                <span className="rounded-full bg-muted/80 px-3 py-1.5 border border-border/50">
                  Responsive communication
                </span>
              </div>
            </div>
            <div className="card-elevated h-full">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Industry</p>
                    <p className="text-base font-semibold text-foreground">
                      {config.industry}
                    </p>
                  </div>
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Building2 className="h-5 w-5 text-primary" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-lg border border-border/60 bg-muted/50 p-3 space-y-0.5">
                    <p className="text-xs text-muted-foreground">
                      Business Type
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {config.businessType}
                    </p>
                  </div>
                  <div className="rounded-lg border border-border/60 bg-muted/50 p-3 space-y-0.5">
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="text-sm font-semibold text-foreground">
                      {formatFullAddress()}
                    </p>
                  </div>
                </div>
                <div className="rounded-lg border border-border/60 bg-muted/50 p-3 space-y-1.5">
                  <p className="text-xs text-muted-foreground">Contact</p>
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
                    <a
                      href={`tel:${config.phoneRaw}`}
                      className="hover:text-primary transition-colors"
                    >
                      {config.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <Mail className="h-3.5 w-3.5 text-primary shrink-0" />
                    <a
                      href={`mailto:${config.email}`}
                      className="hover:text-primary transition-colors"
                    >
                      {config.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Info Section */}
      <section className="section-padding bg-background">
        <div className="container-page">
          <div className="max-w-5xl mx-auto">
            <div className="card-elevated animate-scale-in">
              <div className="grid grid-cols-1 lg:grid-cols-2 section-gap">
                <div className="space-y-4">
                  <div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-4">
                      About Our Business
                    </h2>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                      {config.companyName} is a{" "}
                      {config.businessType.toLowerCase()} operating in the{" "}
                      {config.industry} industry. We specialize in connecting
                      landowners with buyers through professional, transparent
                      services.
                    </p>
                  </div>
                  <div className="space-y-3">
                    {benefits.map((benefit, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-success/10">
                          <CheckCircle className="h-4 w-4 text-success" />
                        </div>
                        <span className="text-foreground text-sm font-medium">
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl bg-muted/50 p-6 border border-border/50">
                  <h3 className="font-semibold text-base text-foreground mb-5">
                    Contact Information
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <Building2 className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground text-sm mb-0.5">
                          {config.companyName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {config.businessType}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <MapPin className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground text-sm mb-0.5">
                          Address
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatFullAddress()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <Phone className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground text-sm mb-0.5">
                          Phone
                        </p>
                        <a
                          href={`tel:${config.phoneRaw}`}
                          className="text-xs text-muted-foreground hover:text-primary transition-colors"
                        >
                          {config.phone}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <Mail className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground text-sm mb-0.5">
                          Email
                        </p>
                        <a
                          href={`mailto:${config.email}`}
                          className="text-xs text-muted-foreground hover:text-primary transition-colors"
                        >
                          {config.email}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-muted/30">
        <div className="container-page">
          <div className="text-center mb-10 space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
              Why Choose Us
            </h2>
            <p className="text-muted-foreground text-sm max-w-xl mx-auto">
              We combine professional land acquisition services with compliant,
              transparent communication.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 section-gap">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card-elevated text-center group hover:border-primary/40 transition-all duration-200"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 mx-auto mb-4 group-hover:bg-primary/15 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-base text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.06%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-50" />
        <div className="container-page relative">
          <div className="max-w-2xl mx-auto text-center space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Stay Informed
            </h2>
            <p className="text-white/90 text-sm sm:text-base leading-relaxed mb-6">
              Sign up for SMS updates to receive exclusive land acquisition
              opportunities and market insights directly to your phone.
            </p>
            <Button
              asChild
              size="default"
              className="bg-surface-blue text-primary hover:bg-surface-blue-hover font-medium shadow-md border border-primary/20"
            >
              <Link to="/sms-optin">
                Subscribe to Updates
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
