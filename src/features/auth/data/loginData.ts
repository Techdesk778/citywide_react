import { AppColors } from '@/shared/theme/Colors';

export interface EscrowBadge {
  id: string;
  label: string;
  dotColor: string;
}

export interface FeatureHighlight {
  id: string;
  icon: 'card' | 'lock';
  boldText: string;
  regularText: string;
}

export interface LoginPageData {
  brand: {
    name: string;
    supportPrompt: string;
    supportAction: string;
  };
  hero: {
    title: string;
    subtitle: string;
    newUserPrompt: string;
    createAccountText: string;
  };
  escrowCard: {
    title: string;
    description: string;
    badges: EscrowBadge[];
  };
  highlights: FeatureHighlight[];
  form: {
    emailTabLabel: string;
    phoneTabLabel: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    forgotPasswordText: string;
    submitButtonText: string;
  };
  footer: {
    troublePrompt: string;
    chatAction: string;
    regulatoryText: string;
    privacyText: string;
    termsText: string;
  };
}

export const LOGIN_DATA: LoginPageData = {
  brand: {
    name: 'citywide',
    supportPrompt: 'Need assistance? ',
    supportAction: 'Contact Support',
  },
  hero: {
    title: 'Get your credit\ncard',
    subtitle:
      'The lowest payback rates in the\nmarket — built for total\ntransaction confidence.',
    newUserPrompt: 'New user? ',
    createAccountText: 'Create account',
  },
  escrowCard: {
    title: 'Secure your goods with our escrow',
    description:
      'Locally and internationally — transact with full confidence. Funds remain protected in custodial reserve until items are verified and delivered safely.',
    badges: [
      { id: '1', label: 'Local Delivery', dotColor: AppColors.success },
      { id: '2', label: 'Global Cross-Border', dotColor: AppColors.accent },
      { id: '3', label: '100% Fraud Protection', dotColor: AppColors.accent },
    ],
  },
  highlights: [
    {
      id: '1',
      icon: 'card',
      boldText: 'Lowest payback rates',
      regularText: ' — transparent terms with zero hidden fees',
    },
    {
      id: '2',
      icon: 'lock',
      boldText: '',
      regularText: 'Bank-grade 256-bit encryption & multi-factor custodial security',
    },
  ],
  form: {
    emailTabLabel: 'Email',
    phoneTabLabel: 'Phone number',
    emailLabel: 'Email address',
    emailPlaceholder: 'name@example.com',
    phoneLabel: 'Phone number',
    phonePlaceholder: '8012345678',
    passwordLabel: 'Password',
    passwordPlaceholder: '••••••••••••••••',
    forgotPasswordText: 'Forgot password?',
    submitButtonText: 'Sign in',
  },
  footer: {
    troublePrompt: 'Trouble signing in? ',
    chatAction: 'Chat with us',
    regulatoryText:
      'Citywide is licensed by the SEC as a Fund Manager. CFTL Digital is licensed by the SEC as a digital sub-broker with Meristem Stockbrokers as its sponsoring broker.',
    privacyText: 'Privacy',
    termsText: 'Terms',
  },
};
