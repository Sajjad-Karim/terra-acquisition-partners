export const config = {
  companyName: "Terra Acquisition Partners",
  businessType: "Land Acquisition Company",
  industry: "Real Estate",
  ownerName: "Joseph Whitner",
  address: {
    street: "203 NE 86th St",
    city: "El Portal",
    state: "FL",
    zip: "33138",
    country: "United States",
  },
  phone: "+1 (415) 225-5764",
  phoneRaw: "+141522557642",
  email: "team@terra-acquisition.com",
  domain: "terra-acquisition.com",
  smsBrand: "Terra Acquisition Partners",
  useCase:
    "land acquisition opportunities, property inquiries, and related real estate communications",
  messageFrequency:
    "Message frequency varies based on your inquiries and property availability",
  legal: {
    state: "Florida",
    lastUpdated: "January 2026",
  },
};

export function formatAddress(): string {
  const { street, city, state, zip } = config.address;
  return `${street}, ${city}, ${state} ${zip}`;
}

export function formatFullAddress(): string {
  const { street, city, state, zip, country } = config.address;
  return `${street}, ${city}, ${state} ${zip}, ${country}`;
}

export function getHelpText(): string {
  return `Text HELP to ${config.phone} for support`;
}

export function getStopText(): string {
  return `Text STOP to ${config.phone} to opt out`;
}

export function getOptInLanguage(): string {
  return `I consent to receive SMS messages from ${config.companyName} related to ${config.useCase}. ${config.messageFrequency}. Message & data rates may apply. Reply STOP to unsubscribe, HELP for help. See our Terms of Service and Privacy Policy.`;
}

export function getContactOptInLanguage(): string {
  return `If you wish to receive SMS text messages from ${config.companyName}, please check the box below. By checking this box, you give consent to receive SMS for ${config.useCase} according to our Terms and Conditions and Privacy Policy. ${config.messageFrequency}. Standard message and data rates may apply. For HELP, text ${config.phone}. Text STOP to unsubscribe.`;
}
