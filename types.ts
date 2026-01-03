
export enum Step {
  SEARCH = 'search',
  USER_INFO = 'user_info',
  PLANS = 'plans',
  PAYMENT = 'payment',
  DEPLOY = 'deploy',
  SUCCESS = 'success',
  DASHBOARD = 'dashboard'
}

export enum NavTab {
  HOME = 'home',
  HOSTING = 'hosting',
  DOMAINS = 'domains',
  CLOUD = 'cloud',
  CONTACT = 'contact'
}

export interface DeployedSite {
  id: string;
  domain: string;
  planLabel: string;
  planDuration: number;
  price: number;
  paymentNumber: string;
  transactionId: string;
  registrationDate: string;
  expiryDate: string;
  logoUrl?: string;
}

export interface UserData {
  domain: string;
  country: string;
  address: string;
  mobile: string;
  planDuration: number;
  totalPrice: number;
  email?: string;
  paymentNumber?: string;
  transactionId?: string;
  sites: DeployedSite[];
}

export const COUNTRIES = [
  "Bangladesh", "United States", "United Kingdom", "Canada", "Australia", 
  "Germany", "France", "Japan", "India", "Singapore", "United Arab Emirates"
];

export interface Plan {
  years: number;
  price: number;
  oldPrice: number; // Price after offer expires (1.5x)
  label: string;
  features: string[];
  recommended?: boolean;
  savings?: string;
  badge?: string;
}

export const PLANS: Plan[] = [
  {
    years: 1,
    price: 2800,
    oldPrice: 4200, // 2800 * 1.5
    label: "Starter Cloud",
    badge: "Limited Offer",
    features: [
      "1 Managed Website",
      "20GB Pure NVMe SSD",
      "Free SSL Certificate",
      "Standard 24/7 Support",
      "Global Edge CDN"
    ]
  },
  {
    years: 2,
    price: 4800,
    oldPrice: 7200, // 4800 * 1.5
    label: "Business Pro",
    savings: "Best Value",
    badge: "New Year Deal",
    features: [
      "10 Managed Websites",
      "100GB Pure NVMe SSD",
      "Free SSL Certificate",
      "1 Free Domain",
      "Priority Live Support",
      "Security Shield"
    ]
  },
  {
    years: 3,
    price: 6800,
    oldPrice: 10200, // 6800 * 1.5
    label: "Expert Choice",
    recommended: true,
    savings: "Save 50%",
    badge: "Most Popular",
    features: [
      "Unlimited Websites",
      "250GB Pure NVMe SSD",
      "Free SSL & Domain",
      "Premium SEO Tools",
      "VIP Dedicated Support",
      "Daily Auto Backups"
    ]
  },
  {
    years: 4,
    price: 8800,
    oldPrice: 13200, // 8800 * 1.5
    label: "Ultimate Enterprise",
    savings: "Max Value",
    badge: "VIP Exclusive",
    features: [
      "Unlimited Nodes",
      "1TB NVMe Storage",
      "5 Free Global Domains",
      "Advanced AI Tools",
      "24/7 Phone Support",
      "Disaster Recovery",
      "Private Nameservers"
    ]
  }
];
