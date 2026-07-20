type ContactMethod = {
  label: string;
  value: string;
  detail?: string;
  icon: "mail" | "phone" | "location";
  tone: "primary" | "secondary" | "neutral";
};

type SubjectOption = {
  value: string;
  label: string;
};

export const contactHero = {
  title: "Let's scale the infrastructure together.",
  description:
    "Whether you're looking to integrate our swap technology, partner on regional rollouts, or need technical support, our team is ready to connect.",
};

export const contactMethods: ContactMethod[] = [
  {
    label: "Email Support",
    value: "contact@jeoswap.com",
    detail: "Average response time: 2 hours",
    icon: "mail",
    tone: "primary",
  },
  {
    label: "Enquiry & Support",
    value: "800-2025-999 (Enquiry)\n800-2250-999 (Support)",
    detail: "Available 24/7",
    icon: "phone",
    tone: "secondary",
  },
  {
    label: "Company",
    value: "JEOSWAP",
    icon: "location",
    tone: "neutral",
  },
];

export const contactSubjects: SubjectOption[] = [
  { value: "product-inquiry", label: "Product Inquiry" },
  { value: "dealership", label: "Dealership" },
  { value: "fleet-partnership", label: "Fleet Partnership" },
  { value: "franchise", label: "Franchise" },
  { value: "support", label: "Support" },
];

export const networkFootprint = {
  title: "Our Growing Network",
  description:
    "JEOSWAP is rapidly expanding across India's key cities, bringing smart battery swapping infrastructure and clean energy solutions closer to drivers, households, and fleet operators.",
  cities: [
    "Delhi",
    "Mumbai",
    "Kolkata",
    "Patna",
    "Lucknow",
    "Varanasi",
    "Ranchi",
    "Bhopal",
  ],
};
