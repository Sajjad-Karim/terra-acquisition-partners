import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Layout } from "@/components/Layout";
import {
  config,
  formatFullAddress,
  getContactOptInLanguage,
  getHelpText,
  getStopText,
} from "@/lib/config";
import { toast } from "sonner";

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  smsConsent: boolean;
  smsTerms: boolean;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    smsConsent: false,
    smsTerms: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Please enter your name.");
      return;
    }

    if (!formData.email.trim() || !validateEmail(formData.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (!formData.message.trim()) {
      toast.error("Please enter your message.");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const successMessage = formData.smsConsent
      ? "Message sent successfully! You have also been subscribed to SMS updates."
      : "Message sent successfully! We'll get back to you soon.";

    toast.success(successMessage);
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      smsConsent: false,
    });
    setIsSubmitting(false);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-background py-10 sm:py-14">
        <div className="container-page">
          <div className="max-w-2xl mx-auto text-center space-y-5">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-border/60 bg-card">
              <Mail className="h-6 w-6 text-primary" />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Get in touch
              </p>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
                Contact Us
              </h1>
              <p className="text-sm text-muted-foreground">
                Have questions about land acquisition? We're here to help.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2 text-xs text-muted-foreground">
              <span className="rounded-full border border-border/60 bg-card px-3 py-1.5">
                Responsive support
              </span>
              <span className="rounded-full border border-border/60 bg-card px-3 py-1.5">
                Transparent communication
              </span>
              <span className="rounded-full border border-border/60 bg-card px-3 py-1.5">
                A2P compliant
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-background pt-6 sm:pt-10 pb-16 sm:pb-20 lg:pb-24">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-3 section-gap max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="lg:col-span-1 h-fit">
              <div className="card-elevated h-full">
                <h2 className="font-serif text-xl font-bold text-foreground mb-6">
                  Get in Touch
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1 text-sm">
                        Address
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {formatFullAddress()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1 text-sm">
                        Phone
                      </h3>
                      <a
                        href={`tel:${config.phoneRaw}`}
                        className="text-xs text-muted-foreground hover:text-primary transition-colors"
                      >
                        {config.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1 text-sm">
                        Email
                      </h3>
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

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="card-elevated animate-scale-in">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name Field */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="name"
                        className="text-foreground font-medium"
                      >
                        Full Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Jane Doe"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="bg-background"
                        required
                      />
                    </div>

                    {/* Email Field */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="text-foreground font-medium"
                      >
                        Email <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="jane@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="bg-background"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Phone Field */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="phone"
                        className="text-foreground font-medium"
                      >
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 123-4567"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="bg-background"
                      />
                    </div>

                    {/* Subject Field */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="subject"
                        className="text-foreground font-medium"
                      >
                        Subject
                      </Label>
                      <Input
                        id="subject"
                        type="text"
                        placeholder="Property inquiry"
                        value={formData.subject}
                        onChange={(e) =>
                          setFormData({ ...formData, subject: e.target.value })
                        }
                        className="bg-background"
                      />
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="message"
                      className="text-foreground font-medium"
                    >
                      Message <span className="text-destructive">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Hi, I would like to learn more about your services."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="bg-background min-h-[150px]"
                      required
                    />
                  </div>

                  {/* Optional SMS Opt-in */}
                  <div className="bg-muted/50 rounded-xl p-5 border border-border/50 space-y-4">
                    <h3 className="font-semibold text-foreground text-sm">
                      Optional: Opt in to SMS updates
                    </h3>
                    <div className="flex items-start gap-4">
                      <Checkbox
                        id="smsConsent"
                        checked={formData.smsConsent}
                        onCheckedChange={(checked) =>
                          setFormData({
                            ...formData,
                            smsConsent: checked as boolean,
                          })
                        }
                        className="mt-1"
                      />
                      <Label
                        htmlFor="smsConsent"
                        className="text-sm text-muted-foreground leading-relaxed cursor-pointer"
                      >
                        By checking, you are allowing to receive transactional/informational SMS
                        communications regarding account notifications, customer care, etc, from{" "}
                        {config.companyName}. Message frequency may vary. Message and data rates may
                        apply. Reply HELP for help or STOP to opt-out.
                      </Label>
                    </div>
                    <div className="flex items-start gap-4">
                      <Checkbox
                        id="smsTerms"
                        checked={formData.smsTerms}
                        onCheckedChange={(checked) =>
                          setFormData({
                            ...formData,
                            smsTerms: checked as boolean,
                          })
                        }
                        className="mt-1"
                      />
                      <Label
                        htmlFor="smsTerms"
                        className="text-sm text-muted-foreground leading-relaxed cursor-pointer"
                      >
                        By checking, I accept the{" "}
                        <Link
                          to="/terms"
                          className="text-primary hover:underline font-medium"
                        >
                          Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link
                          to="/privacy-policy"
                          className="text-primary hover:underline font-medium"
                        >
                          Privacy Policy
                        </Link>
                        .
                      </Label>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary-dark text-primary-foreground font-medium"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
