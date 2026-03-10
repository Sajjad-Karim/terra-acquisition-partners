import { Layout } from "@/components/Layout";
import { config, formatFullAddress, getHelpText, getStopText } from "@/lib/config";

export default function Terms() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-background py-10 sm:py-14">
        <div className="container-page">
          <div className="max-w-2xl mx-auto text-center space-y-2">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Legal
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
              Terms of Service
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

              {/* Section 1 - Acceptance of Terms */}
              <div className="legal-section">
                <h2>1. Acceptance of Terms</h2>
                <p>
                  By accessing or using the services of {config.companyName} ("we," "our," or "us"), 
                  including our website and SMS messaging services, you agree to be bound by these 
                  Terms of Service. If you do not agree to these terms, please do not use our services.
                </p>
              </div>

              {/* Section 2 - SMS Text Message Service Terms */}
              <div className="legal-section">
                <h2>2. SMS Text Message Service Terms</h2>
                <p>
                  By providing your mobile phone number and checking the consent box on our opt-in forms, 
                  you expressly consent to receive SMS text messages from {config.companyName} for {config.useCase}.
                </p>
                
                <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">
                  Message Frequency and Charges
                </h3>
                <ul>
                  <li>{config.messageFrequency}.</li>
                  <li>Message and data rates may apply. Contact your mobile carrier for details about your text plan.</li>
                  <li>Carriers are not liable for delayed or undelivered messages.</li>
                </ul>

                <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">Opting Out</h3>
                <ul>
                  <li>Reply STOP to opt out of SMS messages at any time. {getStopText()}.</li>
                  <li>Upon opting out, you will receive a confirmation message and no further SMS messages from us.</li>
                  <li>You may re-subscribe at any time by completing our opt-in form.</li>
                </ul>

                <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">Getting Help</h3>
                <ul>
                  <li>Reply HELP for assistance with our SMS program. {getHelpText()}.</li>
                  <li>You may also contact us via email at {config.email}.</li>
                </ul>
              </div>

              {/* Section 3 - A2P 10DLC Compliance */}
              <div className="legal-section">
                <h2>3. A2P 10DLC Compliance</h2>
                <p>
                  Our SMS services comply with A2P 10DLC (Application-to-Person 10-Digit Long Code) 
                  and TCPA (Telephone Consumer Protection Act) regulations. Our practices include:
                </p>
                <ul>
                  <li><strong>Explicit Consent Required:</strong> We only send messages to users who have explicitly opted in.</li>
                  <li><strong>Clear Opt-Out:</strong> Every message includes instructions to opt out.</li>
                  <li><strong>Consent Records:</strong> We maintain records of consent including date, time, and method.</li>
                  <li><strong>Purpose Limitation:</strong> Messages are sent only for the stated purposes at the time of consent.</li>
                  <li><strong>Carrier Compliance:</strong> We are properly registered with wireless carriers and The Campaign Registry.</li>
                </ul>
              </div>

              {/* Section 4 - Prohibited Uses */}
              <div className="legal-section">
                <h2>4. Use of Service</h2>
                <p>You agree to use our services only for lawful purposes and in accordance with these Terms. You agree not to:</p>
                <ul>
                  <li>Use our services in any way that violates any applicable law or regulation</li>
                  <li>Provide false or misleading information</li>
                  <li>Interfere with the proper working of our services</li>
                  <li>Attempt to gain unauthorized access to our systems</li>
                </ul>
              </div>

              {/* Section 5 - Privacy and Data Protection */}
              <div className="legal-section">
                <h2>5. Privacy and Data Protection</h2>
                <p>
                  Your privacy is important to us. Please review our Privacy Policy, which explains 
                  how we collect, use, and protect your information.
                </p>
                <ul>
                  <li>We will never sell or share your mobile number with third parties for marketing purposes.</li>
                  <li>Your information is protected using industry-standard security measures.</li>
                  <li>You can request access to or deletion of your personal information at any time.</li>
                </ul>
              </div>

              {/* Section 6 - Limitation of Liability */}
              <div className="legal-section">
                <h2>6. Limitation of Liability</h2>
                <p>
                  To the fullest extent permitted by applicable law, {config.companyName} shall not 
                  be liable for any indirect, incidental, special, consequential, or punitive damages, 
                  including but not limited to loss of profits, data, or other intangible losses, 
                  resulting from your use of or inability to use our services.
                </p>
                <p>
                  We are not liable for any delays or failures in SMS message delivery due to 
                  carrier network issues or other circumstances beyond our control.
                </p>
              </div>

              {/* Section 7 - Changes to Terms */}
              <div className="legal-section">
                <h2>7. Changes to Terms</h2>
                <p>
                  We reserve the right to modify these Terms of Service at any time. We will notify 
                  you of any changes by updating the "Last Updated" date at the top of this page. 
                  Your continued use of our services after any changes indicates your acceptance of 
                  the updated terms.
                </p>
              </div>

              {/* Section 8 - Contact Information */}
              <div className="legal-section">
                <h2>8. Contact Information</h2>
                <p>
                  If you have any questions about these Terms of Service, please contact us:
                </p>
                <div className="bg-muted/50 rounded-xl p-6 mt-5 border border-border/50">
                  <p className="font-bold text-foreground mb-3 text-lg">{config.companyName}</p>
                  <p className="text-muted-foreground mb-2">{formatFullAddress()}</p>
                  <p className="text-muted-foreground mb-2">Phone: {config.phone}</p>
                  <p className="text-muted-foreground">Email: {config.email}</p>
                </div>
              </div>

              {/* Section 9 - Governing Law */}
              <div className="legal-section">
                <h2>9. Governing Law</h2>
                <p>
                  These Terms of Service shall be governed by and construed in accordance with the 
                  laws of the State of {config.legal.state}, without regard to its conflict of law principles. 
                  Any disputes arising from these terms shall be resolved in the courts of {config.legal.state}.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
