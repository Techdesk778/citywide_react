export interface ContactMethod {
  id: string;
  title: string;
  description: string;
  icon: 'mail-outline' | 'chatbubble-ellipses-outline' | 'help-circle-outline' | 'shield-checkmark-outline' | 'document-text-outline';
  href: string;
}

export const WHATSAPP_SUPPORT_URL =
  'https://wa.me/2347035823902?text=Hello%20Citywide%20Support';

export const contactMethods: ContactMethod[] = [
  {
    id: 'email',
    title: 'Email support',
    description: 'support@citywide.pay',
    icon: 'mail-outline',
    href: 'mailto:support@citywide.pay',
  },
  {
    id: 'whatsapp',
    title: 'Chat with us on WhatsApp',
    description: 'Message our support team directly.',
    icon: 'chatbubble-ellipses-outline',
    href: WHATSAPP_SUPPORT_URL,
  },
  {
    id: 'help-center',
    title: 'Help center',
    description: 'Find answers to common questions.',
    icon: 'help-circle-outline',
    href: 'https://citywide.pay/help',
  },
  {
    id: 'disputes',
    title: 'Dispute resolution',
    description: 'Get assistance with a transaction dispute.',
    icon: 'shield-checkmark-outline',
    href: 'https://citywide.pay/disputes',
  },
  {
    id: 'arbitration',
    title: 'Arbitration desk',
    description: 'Learn about formal dispute resolution.',
    icon: 'document-text-outline',
    href: 'https://citywide.pay/arbitration',
  },
];
