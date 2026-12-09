export interface SupportFaq {
  label: string;
  question: string;
  keywords: string[];
  answer: string;
  category?:
    | "Account & KYC"
    | "Credit & Cards"
    | "Escrow"
    | "Payments & Security"
    | "Support";
}

export const supportFaqs: SupportFaq[] = [
  // --- ACCOUNT & KYC ---
  {
    label: "Verify my account",
    question: "How do I verify my account?",
    keywords: [
      "verify",
      "verification",
      "kyc",
      "tier",
      "nin",
      "bvn",
      "utility bill",
    ],
    category: "Account & KYC",
    answer:
      "Open Profile > Verify account and complete the five checks shown: enter your 11-digit BVN and NIN, add your home address, upload a recent utility bill (PDF, JPG or PNG up to 5 MB), and take a selfie with your camera. When all checks are complete, this demo marks your account verified and assigns Tier 2. Live identity checks and email delivery are not connected yet.",
  },
  {
    label: "Verification failed",
    question: "Why was my verification rejected?",
    keywords: [
      "rejected",
      "failed",
      "pending",
      "stuck",
      "approve",
      "declined kyc",
    ],
    category: "Account & KYC",
    answer:
      "Check that your BVN and NIN each contain 11 digits, your home address is complete, and your utility bill is a PDF, JPG or PNG no larger than 5 MB. Allow camera access and try taking the selfie again in good lighting. The current demo does not show server rejection reasons or a document re-review status; use Contact us if a step still will not complete.",
  },

  // --- CREDIT & CARDS ---
  {
    label: "Check my limit",
    question: "How do I check my credit limit?",
    keywords: [
      "limit",
      "credit",
      "eligible",
      "eligibility",
      "borrow",
      "qualify",
    ],
    category: "Credit & Cards",
    answer:
      "Tap Check your credit limit on Home. Complete account verification first, then review the randomly assigned demo offer and accept it if you want to continue. Confirm your card delivery address before submitting the request. This is test data and is not a real credit decision or a calculation from credit bureau or bank-statement data.",
  },
  {
    label: "Card setup & usage",
    question: "How do I get and use my credit card?",
    keywords: [
      "card",
      "virtual card",
      "physical card",
      "cvv",
      "pin",
      "freeze",
      "pos",
      "online payment",
    ],
    category: "Credit & Cards",
    answer:
      "Start from Check your credit limit on Home. After verification and acceptance, confirm the delivery address and submit the card request; the app shows its approval status afterward. For card controls, open Credit score > Card settings to see online, international, ATM and tap-to-pay switches, a daily spending cap, and a freeze control. These controls are demo-only and do not change a live card.",
  },
  {
    label: "Repayments & due dates",
    question: "How and when do I repay my credit?",
    keywords: [
      "repay",
      "repayment",
      "pay back",
      "due date",
      "interest",
      "late fee",
      "overdue",
      "installment",
    ],
    category: "Credit & Cards",
    answer:
      "Tap Repay now on Home, or open Credit score > Repay balance. Choose Pay full or Pay part, enter a partial amount if needed, and select your Citywide Naira account balance. A full payment clears the displayed balance; a partial payment leaves the remaining amount due. This demo updates the displayed wallet and credit balance locally and does not move real money.",
  },

  // --- ESCROW ---
  {
    label: "How escrow works",
    question: "How does escrow work?",
    keywords: ["escrow", "deal", "transaction", "safe pay", "buyer", "seller"],
    category: "Escrow",
    answer:
      "Open Escrow > New escrow and enter the deal, parties, amount, delivery details and inspection period (24, 48 or 72 hours). The deal screen guides the parties through the displayed funding, delivery review and completion steps. Escrow status changes are simulated in this demo; it does not hold or release real funds.",
  },
  {
    label: "Escrow dispute",
    question: "What happens if there is a problem with an escrow deal?",
    keywords: [
      "dispute",
      "scam",
      "refund",
      "cancel escrow",
      "not delivered",
      "issue with seller",
      "issue with buyer",
    ],
    category: "Escrow",
    answer:
      "Open an eligible deal in Escrow and choose File a dispute. Select a reason and add details. The demo marks the deal as under review, but it does not freeze real funds or provide a resolution timeline. For help with a transaction, use Contact us > Dispute resolution.",
  },
  {
    label: "Escrow fees",
    question: "What are the fees for using escrow?",
    keywords: [
      "fee",
      "fees",
      "charge",
      "charges",
      "commission",
      "cost",
      "how much",
    ],
    category: "Escrow",
    answer:
      "The app does not currently show a fixed escrow fee or fee split. For international deals, it displays an estimated Naira equivalent and notes that provider rates or fees may change the final amount. Review the estimate shown in the app; escrow payments are not processed in this demo.",
  },

  // --- PAYMENTS & SECURITY ---
  {
    label: "Send, receive & hold money",
    question: "Can I send, receive and hold money in my account?",
    keywords: [
      "send",
      "sending",
      "transfer",
      "transferring",
      "receive",
      "receiving",
      "hold",
      "holding",
      "account balance",
      "wallet",
      "money",
    ],
    category: "Payments & Security",
    answer:
      "Yes. You can send money, receive money, and hold a balance in your Citywide account. Open Account to see your balance, account details and transactions. Savings is the feature currently marked Coming soon.",
  },
  {
    label: "Savings",
    question: "Is the savings feature available?",
    keywords: ["save", "savings", "saving", "auto-save", "automate savings"],
    category: "Payments & Security",
    answer:
      "Savings is marked Coming soon in the app. You can still send and receive money and hold a balance in your Citywide account.",
  },
  {
    label: "Security & PIN reset",
    question: "How do I reset my PIN or secure my account?",
    keywords: [
      "password",
      "pin",
      "forgot",
      "hacked",
      "stolen",
      "2fa",
      "biometric",
      "lock account",
    ],
    category: "Payments & Security",
    answer:
      "Profile > Settings contains biometric sign-in and login-alert preferences. Credit score > Card settings shows demo card controls, including a freeze switch. PIN changes and account locking are not connected in this demo. Never share your password or one-time codes; use Contact us if you need help.",
  },

  // --- SUPPORT ---
  {
    label: "Talk to a person",
    question: "How can I speak to support?",
    keywords: [
      "person",
      "human",
      "agent",
      "support",
      "whatsapp",
      "contact",
      "call",
      "email",
      "help",
    ],
    category: "Support",
    answer:
      "Open Contact us from the app menu or your profile. You can email support@citywide.pay or choose Chat with us on WhatsApp. The screen also links to the Help center and dispute-support pages; support hours are not listed in the app.",
  },
];

function matchesKeyword(messageWords: string[], keyword: string): boolean {
  const keywordWords = keyword.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  return keywordWords.length > 0 && messageWords.some((_, start) => (
    keywordWords.every((word, offset) => messageWords[start + offset] === word)
  ));
}

export function getSupportReply(
  message: string,
  firstName = "",
  timeGreeting = "",
): string {
  const normalizedMessage = message.toLowerCase().trim();
  const messageWords = normalizedMessage.match(/[a-z0-9]+/g) ?? [];

  if (!normalizedMessage) {
    return "Hi there! I can help with account verification, credit limits and card requests, repayments, escrow, and account settings. Choose a FAQ or type a question.";
  }

  const isGreeting = /^(?:hi|hello|hey|howdy|greetings|welcome|yo|sup|morning|afternoon|evening|good\s+(?:morning|afternoon|evening|night|day)|what'?s\s+(?:up|going on))(?:\s+there)?[!,.?\s]*$/i.test(normalizedMessage);
  if (isGreeting) {
    const welcome = firstName.trim() ? `Welcome, ${firstName.trim()}!` : "Welcome!";
    const helpPrompt = timeGreeting
      ? `${timeGreeting}, how can I help you today?`
      : "How can I help you today?";
    return `${welcome} ${helpPrompt}`;
  }

  // Score each FAQ by how many keywords match so specific queries (e.g. "escrow dispute")
  // win over generic ones (e.g. "escrow")
  let bestMatch: SupportFaq | null = null;
  let highestScore = 0;

  for (const faq of supportFaqs) {
    const score = faq.keywords.reduce((total, keyword) => {
      if (matchesKeyword(messageWords, keyword)) {
        // Longer keyword phrases carry slightly higher specificity weight
        return total + (keyword.includes(" ") ? 2 : 1);
      }
      return total;
    }, 0);

    if (score > highestScore) {
      highestScore = score;
      bestMatch = faq;
    }
  }

  return (
    bestMatch?.answer ??
    "I didn’t quite catch that. I can help with account verification, credit limits and card requests, repayments, escrow, and account settings. Try a FAQ above, or open Contact us to reach support by email or WhatsApp."
  );
}
