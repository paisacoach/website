export const APP_LAUNCH_STATUS = 'coming_soon' as 'coming_soon' | 'launched'
export const GOOGLE_PLAY_URL: string | null = null
export const APP_STORE_URL: string | null = null

/**
 * Business details shown on Contact, Delete account and in the footer. Razorpay and Google Play need them on the
 * website before going live. null = not filled in yet: the page shows "to be added" instead of guessing.
 */
export const business = {
  /** Legal name of the business that runs Paisa Coach (company or proprietor). */
  legalName: null as string | null,
  /** Registered / postal address in India. */
  address: null as string | null,
  /** Support email (also on the Terms and Privacy Policy). */
  supportEmail: 'hello@paisacoach.in',
  /** Grievance officer (DPDP Act 2023): name and email. */
  grievanceName: null as string | null,
  grievanceEmail: null as string | null,
}

/** Plans — must match the app's server settings (Billing:Plans). Prices in rupees per month. */
export const plans = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    note: 'Always free',
    best: false,
    features: [
      'Income, expenses, EMIs and cards in one place',
      'Monthly surplus and debt overview',
      'Avalanche vs snowball debt planner',
      'Quick answers from the built-in coach',
      'Earn Gold Points for EMIs paid on time',
    ],
  },
  {
    id: 'plus',
    name: 'Paisa Plus',
    price: 99,
    note: 'per month',
    best: false,
    features: [
      'Everything in Free',
      'Ask the AI coach anything — 10 messages a day',
      'Monthly report as PDF / CSV',
      'Unlimited goals and saved plans',
      'Redeem Gold Points for rewards',
    ],
  },
  {
    id: 'pro',
    name: 'Paisa Pro',
    price: 199,
    note: 'per month',
    best: true,
    features: ['Everything in Plus', 'AI coach — 30 messages a day', 'Deeper what-if planning'],
  },
]

export const navLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'Features', href: '/#features' },
  { label: 'About', href: '/#about' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Contact', href: '/contact/' },
]

export const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy/' },
  { label: 'Terms of Service', href: '/terms/' },
  { label: 'Refund & Cancellation', href: '/refund/' },
  { label: 'Delete your account', href: '/delete-account/' },
  { label: 'Contact & grievance', href: '/contact/' },
]

/** Shown on every page (the app's in-app disclaimer, verbatim). */
export const DISCLAIMER =
  'Paisa Coach provides budgeting, debt-planning and educational information based on information you enter. Estimates may differ from lender statements and actual terms. The app does not lend money, execute payments, provide a credit decision, or guarantee savings or debt-free dates. Verify payment amounts and prepayment conditions with your lender. The app is not a substitute for qualified legal, tax or investment advice.'
