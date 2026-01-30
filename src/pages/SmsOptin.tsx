import { useState } from "react";
import { Link } from "react-router-dom";
import { MessageSquare, CheckCircle, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Layout } from "@/components/Layout";
import {
  config,
  getOptInLanguage,
  getHelpText,
  getStopText,
} from "@/lib/config";
import { toast } from "sonner";

interface FormData {
  name: string;
  phone: string;
  email: string;
  consent: boolean;
}

export default function SmsOptin() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    consent: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validatePhone = (phone: string): boolean => {
    const phoneRegex =
      /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    return phoneRegex.test(phone.replace(/\s/g, ""));
  };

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

    if (!formData.phone.trim() || !validatePhone(formData.phone)) {
      toast.error("Please enter a valid phone number.");
      return;
    }

    if (!formData.email.trim() || !validateEmail(formData.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (!formData.consent) {
      toast.error("Please check the consent box to continue.");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast.success("You have successfully subscribed to SMS updates!");
    setFormData({ name: "", phone: "", email: "", consent: false });
    setIsSubmitting(false);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-background py-10 sm:py-14">
        <div className="container-page">
          <div className="max-w-2xl mx-auto text-center space-y-5">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-border/60 bg-card">
              <MessageSquare className="h-6 w-6 text-primary" />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Stay informed
              </p>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
                SMS Updates Subscription
              </h1>
              <p className="text-sm text-muted-foreground">
                Sign up to receive exclusive land acquisition opportunities and
                updates directly to your phone.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2 text-xs text-muted-foreground">
              <span className="rounded-full border border-border/60 bg-card px-3 py-1.5">
                Fast notifications
              </span>
              <span className="rounded-full border border-border/60 bg-card px-3 py-1.5">
                A2P compliant
              </span>
              <span className="rounded-full border border-border/60 bg-card px-3 py-1.5">
                Transparent frequency
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="bg-background pt-6 sm:pt-10 pb-16 sm:pb-20 lg:pb-24">
        <div className="container-page">
            <div className="max-w-xl mx-auto">
            <div className="card-elevated animate-scale-in">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground font-medium">
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="bg-background"
                    required
                  />
                </div>

                {/* Phone Field */}
                <div className="space-y-2">
                  <Label
                    htmlFor="phone"
                    className="text-foreground font-medium"
                  >
                    Phone Number <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(123) 456-7890"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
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
                    Email Address <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="bg-background"
                    required
                  />
                </div>

                {/* Consent Checkbox */}
                <div className="bg-muted/50 rounded-xl p-5 border border-border/50 space-y-3">
                  <div className="flex items-start gap-4">
                    <Checkbox
                      id="consent"
                      checked={formData.consent}
                      onCheckedChange={(checked) =>
                        setFormData({
                          ...formData,
                          consent: checked as boolean,
                        })
                      }
                      className="mt-1"
                    />
                    <Label
                      htmlFor="consent"
                      className="text-sm text-foreground leading-relaxed cursor-pointer"
                    >
                      {getOptInLanguage().split("Terms of Service")[0]}
                      <Link
                        to="/terms"
                        className="text-primary hover:underline font-medium"
                      >
                        Terms of Service
                      </Link>
                      {" and "}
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
                  {isSubmitting ? "Subscribing..." : "Subscribe to SMS Updates"}
                </Button>
              </form>

              {/* Additional Disclosures */}
              <div className="mt-8 pt-6 border-t border-border/50">
                <div className="flex items-start gap-2.5 mb-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Info className="h-4 w-4 text-primary" />
                  </div>
                  <h3 className="font-semibold text-base text-foreground pt-0.5">
                    Important Information
                  </h3>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2.5">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-success/10 mt-0.5">
                      <CheckCircle className="h-3 w-3 text-success" />
                    </div>
                    <p className="text-muted-foreground">
                      <strong className="text-foreground">Opt-out:</strong>{" "}
                      {getStopText()}
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-success/10 mt-0.5">
                      <CheckCircle className="h-3 w-3 text-success" />
                    </div>
                    <p className="text-muted-foreground">
                      <strong className="text-foreground">Frequency:</strong>{" "}
                      {config.messageFrequency}
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-success/10 mt-0.5">
                      <CheckCircle className="h-3 w-3 text-success" />
                    </div>
                    <p className="text-muted-foreground">
                      <strong className="text-foreground">Cost:</strong>{" "}
                      Standard message and data rates may apply.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-success/10 mt-0.5">
                      <CheckCircle className="h-3 w-3 text-success" />
                    </div>
                    <p className="text-muted-foreground">
                      <strong className="text-foreground">Help:</strong>{" "}
                      {getHelpText()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
