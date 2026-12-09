import { describe, expect, it } from '@jest/globals';
import { getSupportReply } from './supportFaq';

describe('support FAQ replies', () => {
  it('automatically answers common account and credit questions', () => {
    expect(getSupportReply('How do I VERIFY my account?')).toContain('five checks');
    expect(getSupportReply('Can I check my credit limit?')).toContain('Complete account verification');
  });

  it('offers help options when a message does not match an FAQ', () => {
    expect(getSupportReply('I have another question')).toContain('Contact us');
  });

  it('describes the repayment flow implemented in the app', () => {
    expect(getSupportReply('How do I repay?')).toContain('Pay full or Pay part');
    expect(getSupportReply('How do I repay?')).toContain('does not move real money');
  });

  it('welcomes the signed-in user by name for common greetings', () => {
    expect(getSupportReply('hello!', 'Amara', 'Good morning'))
      .toBe('Welcome, Amara! Good morning, how can I help you today?');
    expect(getSupportReply('good evening', 'Amara'))
      .toBe('Welcome, Amara! How can I help you today?');
  });

  it('matches support keywords inside a challenge description', () => {
    expect(getSupportReply('I have a challenge with receiving money'))
      .toContain('send money, receive money, and hold a balance');
    expect(getSupportReply('I have a challenge with savings'))
      .toContain('Savings is marked Coming soon');
  });
});
