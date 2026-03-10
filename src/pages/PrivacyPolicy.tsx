import { Layout } from "@/components/Layout";
import { config, formatFullAddress, getHelpText, getStopText } from "@/lib/config";

export default function PrivacyPolicy() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-background py-10 sm:py-14">
        <div className="container-page">
          <div className="max-w-2xl mx-auto text-center space-y-2">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Policies
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground text-sm">
              Last Updated: {config.legal.lastUpdated}
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="bg-background pt-6 sm:pt-10 pb-16 sm:pb-20 lg:pb-24">
        <div className="container-page">
          <div className="max-w-4xl mx-auto">
            <div className="card-elevated animate-scale-in prose prose-slate max-w-none">
              
              {/* Introduction */}
              <div className="legal-section">
                <p className="text-muted-foreground leading-relaxed">
                  {config.companyName} ("we," "our," or "us") is committed to protecting your privacy. 
                  This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
                  when you visit our website or subscribe to our SMS messaging service.
                </p>
              </div>

              {/* Section 1 - Information We Collect */}
              <div className="legal-section">
                <h2>1. Information We Collect</h2>
                <p>We may collect the following types of information:</p>
                <ul>
                  <li><strong>Personal Information:</strong> Name, email address, phone number, and mailing address when you provide it to us.</li>
                  <li><strong>SMS Subscription Data:</strong> Mobile phone number and consent records when you opt-in to receive SMS messages.</li>
                  <li><strong>Contact Information:</strong> Details you provide when contacting us through our website or other channels.</li>
                  <li><strong>Usage Data:</strong> Information about how you interact with our website, including IP address and browser type.</li>
                  <li><strong>Communication Preferences:</strong> Your preferences for receiving communications from us.</li>
                </ul>
              </div>

              {/* Section 2 - How We Use Your Information */}
              <div className="legal-section">
                <h2>2. How We Use Your Information</h2>
                <p>We use the information we collect to:</p>
                <ul>
                  <li>Provide, maintain, and improve our services</li>
                  <li>Send you SMS messages if you have opted in to receive them</li>
                  <li>Respond to your inquiries and provide customer support</li>
                  <li>Send administrative information and updates</li>
                  <li>Comply with legal obligations and protect our rights</li>
                </ul>
              </div>

              {/* Section 3 - SMS Text Message Service */}
              <div className="legal-section">
                <h2>3. SMS Text Message Service</h2>
                <p>
                  If you opt-in to receive SMS messages from {config.companyName}, the following applies:
                </p>
                <ul>
                  <li>
                    <strong>Use Case:</strong> We send SMS messages related to {config.useCase},
                    including follow-up messages related to your property inquiry and ongoing conversations.
                  </li>
                  <li>
                    <strong>Message Frequency:</strong> Message frequency varies based on your inquiry,
                    engagement, and property availability. {config.messageFrequency}.
                  </li>
                  <li>
                    <strong>Costs:</strong> Message and data rates may apply. Contact your carrier for details.
                  </li>
                  <li>
                    <strong>Opt-Out:</strong> Reply STOP to opt out at any time. {getStopText()}. You will
                    receive confirmation of your opt-out.
                  </li>
                  <li>
                    <strong>Help:</strong> Reply HELP for assistance. {getHelpText()}.
                  </li>
                  <li>
                    <strong>No Third-Party Sharing:</strong> Mobile information will NOT be shared with third
                    parties for marketing.
                  </li>
                </ul>
              </div>

              {/* Section 4 - Information Sharing */}
              <div className="legal-section">
                <h2>4. Information Sharing</h2>
                <p>
                  We do not sell, trade, or transfer your personal information to third parties for 
                  marketing purposes. We may share your information with:
                </p>
                <ul>
                  <li>Service providers who assist in our operations (subject to confidentiality agreements)</li>
                  <li>Legal authorities when required by law or to protect our rights</li>
                  <li>Business partners for legitimate business purposes with your consent</li>
                </ul>
              </div>

              {/* Section 5 - A2P 10DLC Compliance */}
              <div className="legal-section">
                <h2>5. A2P 10DLC Compliance</h2>
                <p>
                  Our SMS messaging services comply with A2P 10DLC (Application-to-Person 10-Digit Long Code) 
                  and TCPA (Telephone Consumer Protection Act) regulations. We are committed to:
                </p>
                <ul>
                  <li><strong>Explicit Opt-In:</strong> We only send SMS messages to users who have expressly consented to receive them.</li>
                  <li><strong>Clear Opt-Out:</strong> We provide simple and immediate opt-out mechanisms in every message.</li>
                  <li><strong>Transparent Disclosures:</strong> We clearly disclose message frequency, costs, and our identity in all communications.</li>
                  <li><strong>Proper Registration:</strong> We maintain proper registration with carriers and The Campaign Registry (TCR).</li>
                  <li><strong>Consent Records:</strong> We maintain records of consent including timestamp and method of consent.</li>
                </ul>
              </div>

              {/* Section 6 - Your Rights */}
              <div className="legal-section">
                <h2>6. Your Rights</h2>
                <p>You have the right to:</p>
                <ul>
                  <li>Access the personal information we hold about you</li>
                  <li>Request correction of inaccurate information</li>
                  <li>Request deletion of your personal information</li>
                  <li>Opt-out of SMS messages at any time</li>
                  <li>Withdraw consent for data processing</li>
                </ul>
              </div>

              {/* Section 7 - Data Security */}
              <div className="legal-section">
                <h2>7. Data Security</h2>
                <p>
                  We implement appropriate technical and organizational measures to protect your 
                  personal information against unauthorized access, alteration, disclosure, or destruction. 
                  However, no method of transmission over the Internet or electronic storage is 100% secure.
                </p>
              </div>

              {/* Section 8 - Contact Information */}
              <div className="legal-section">
                <h2>8. Contact Information</h2>
                <p>
                  If you have any questions about this Privacy Policy or our data practices, 
                  please contact us:
                </p>
                <div className="bg-muted/50 rounded-xl p-6 mt-5 border border-border/50">
                  <p className="font-bold text-foreground mb-3 text-lg">{config.companyName}</p>
                  <p className="text-muted-foreground mb-2">{formatFullAddress()}</p>
                  <p className="text-muted-foreground mb-2">Phone: {config.phone}</p>
                  <p className="text-muted-foreground">Email: {config.email}</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
