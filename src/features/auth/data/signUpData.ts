export interface SignUpFeatureItem {
  id: string;
  icon: 'card' | 'shield' | 'lock';
  title: string;
  description: string;
}

export interface SignUpPageData {
  brand: {
    name: string;
    badgeText: string;
    existingAccountPrompt: string;
    signInText: string;
    supportPrompt: string;
    supportAction: string;
  };
  hero: {
    pillText: string;
    title: string;
    subtitle: string;
    description: string;
  };
  cardPreview: {
    brandCode: string;
    label: string;
    statusBadge: string;
    cardholderLabel: string;
    cardholderName: string;
    validThruLabel: string;
    validThruValue: string;
  };
  features: SignUpFeatureItem[];
  form: {
    heading: string;
    approvalBadge: string;
    subheading: string;
    firstNameLabel: string;
    firstNamePlaceholder: string;
    lastNameLabel: string;
    lastNamePlaceholder: string;
    otherNamesLabel: string;
    otherNamesOptional: string;
    otherNamesPlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phoneCode: string;
    phonePlaceholder: string;
    passwordLabel: string;
    passwordHint: string;
    passwordPlaceholder: string;
    confirmPasswordLabel: string;
    confirmPasswordPlaceholder: string;
    termsPrefix: string;
    termsLink: string;
    escrowRulesLink: string;
    privacyLink: string;
    submitButtonText: string;
    noCreditPullNote: string;
  };
  footer: {
    troublePrompt: string;
    chatAction: string;
    regulatoryText: string;
    privacyText: string;
    termsText: string;
  };
}

export const SIGNUP_DATA: SignUpPageData = {
  brand: {
    name: 'citywide',
    badgeText: 'ESCROW & CARD',
    existingAccountPrompt: 'Already have an account? ',
    signInText: 'Sign in',
    supportPrompt: 'Need assistance? ',
    supportAction: 'Contact Support',
  },
  hero: {
    pillText: 'Institutional Custody & Escrow Backed',
    title: 'Get your credit\ncard',
    subtitle: 'Secure your goods with our escrow,\nlocally and internationally.',
    description:
      'Unlock institutional-grade credit lines with built-in dual custodial reserve. Transact with buyers or merchants anywhere while retaining complete payback flexibility.',
  },
  cardPreview: {
    brandCode: 'CW',
    label: 'Credit Card',
    statusBadge: 'ESCROW ACTIVE',
    cardholderLabel: 'CARDHOLDER',
    cardholderName: 'NEW VERIFIED MEMBER',
    validThruLabel: 'VALID THRU',
    validThruValue: '12/29',
  },
  features: [
    {
      id: '1',
      icon: 'card',
      title: 'Lowest Credit Payback',
      description:
        'Transparent, competitive payback terms with 0% hidden fees and flexible milestone settlement.',
    },
    {
      id: '2',
      icon: 'shield',
      title: 'Dual-Sided Escrow Protection',
      description:
        'Funds protected locally and cross-border in SEC-regulated custodial accounts until goods arrive verified.',
    },
    {
      id: '3',
      icon: 'lock',
      title: 'Zero Fraud Risk',
      description:
        'Bank-grade 256-bit encryption, instant chargeback mitigation, and segregated custodian protection.',
    },
  ],
  form: {
    heading: 'Create your account',
    approvalBadge: 'Instant Approval',
    subheading: 'Open your escrow-backed credit line in under 2 minutes.',
    firstNameLabel: 'First Name *',
    firstNamePlaceholder: 'Alexander',
    lastNameLabel: 'Last Name *',
    lastNamePlaceholder: 'Wright',
    otherNamesLabel: 'Other Names',
    otherNamesOptional: 'Optional',
    otherNamesPlaceholder: 'Middle name / Alias',
    emailLabel: 'Email address *',
    emailPlaceholder: 'name@example.com',
    phoneLabel: 'Phone Number *',
    phoneCode: '+234 (NG)',
    phonePlaceholder: '8012345678',
    passwordLabel: 'Password *',
    passwordHint: '8+ chars, mixed case',
    passwordPlaceholder: 'Create strong password',
    confirmPasswordLabel: 'Confirm Password *',
    confirmPasswordPlaceholder: 'Repeat your password',
    termsPrefix: 'I agree to Citywide ',
    termsLink: 'Terms of Service',
    escrowRulesLink: 'Escrow Rules',
    privacyLink: 'Privacy Policy',
    submitButtonText: 'Create your Citywide account',
    noCreditPullNote: 'No hard credit pull required to initialize your wallet.',
  },
  footer: {
    troublePrompt: 'Trouble signing up? ',
    chatAction: 'Chat with us',
    regulatoryText:
      'Citywide is licensed by the SEC as a Fund Manager. CFTL Digital is licensed by the SEC as a digital sub-broker with Meristem Stockbrokers as its sponsoring broker.',
    privacyText: 'Privacy',
    termsText: 'Terms',
  },
};