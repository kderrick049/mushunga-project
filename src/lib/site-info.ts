// Facts the board has confirmed. Change them here and every page follows.
export const DONORBOX_URL = "https://donorbox.org/mushunga-project-donations";
export const SUPPORT_EMAIL = "support@mushungaproject.org";
export const MOTTO = "Love. Respect. Acceptance.";
export const CHARITY = {
  name: "Mushunga, Ibanda Children UK Charity",
  number: "1215211",
  jurisdiction: "England and Wales",
  address: "18 Trinity Place, Windsor, SL4 3AT, United Kingdom",
  ugandaName: "Mushunga Community Project",
  ugandaAddress: "P.O. Box 273, Ishongororo, Ibanda, Uganda",
} as const;
export const SPONSORSHIP_PRICES = [
  { level: "Primary & Kindergarten", monthlyUsd: 35 },
  { level: "Secondary school", monthlyUsd: 45 },
] as const;
export const GIFT_AID_NOTE =
  "Add Gift Aid when you give and your donation is worth 25% more at no extra cost to you.";
// How long sponsorship enquiries are kept, as stated in the privacy notice.
export const ENQUIRY_RETENTION = "12 months";
