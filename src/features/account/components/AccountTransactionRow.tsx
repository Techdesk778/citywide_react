import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppColors } from '@/shared/theme/Colors';
import type { AccountTransaction, AccountTransactionSource } from '../data/accountData';
import { formatTransactionAmount } from '../data/accountData';
import { styles } from '../styles/Account.styles';

interface AccountTransactionRowProps {
  transaction: AccountTransaction;
  onPress?: () => void;
  isMobile?: boolean;
}

const sourceIcon: Record<AccountTransactionSource, keyof typeof Ionicons.glyphMap> = {
  account: 'swap-horizontal-outline',
  escrow: 'shield-checkmark-outline',
  creditCard: 'card-outline',
};

const sourceLabel: Record<AccountTransactionSource, string> = {
  account: 'Wallet',
  escrow: 'Escrow',
  creditCard: 'Credit card',
};

export const AccountTransactionRow = ({
  transaction,
  onPress,
  isMobile = false,
}: AccountTransactionRowProps): React.JSX.Element => (
  <Pressable
    accessibilityRole={onPress ? 'button' : undefined}
    disabled={!onPress}
    onPress={onPress}
    style={({ pressed }) => [
      styles.transaction,
      isMobile && styles.mobileTransaction,
      pressed && styles.transactionPressed,
    ]}
  >
    <View style={[styles.directionIcon, transaction.direction === 'in' ? styles.moneyIn : styles.moneyOut]}>
      <Ionicons
        name={sourceIcon[transaction.source]}
        size={16}
        color={transaction.direction === 'in' ? AppColors.success : AppColors.infoText}
      />
    </View>
    <View style={[styles.transactionCopy, isMobile && styles.mobileTransactionCopy]}>
      <Text style={[styles.transactionName, isMobile && styles.mobileTransactionText]}>{transaction.name}</Text>
      <Text style={[styles.transactionDetail, isMobile && styles.mobileTransactionText]}>{sourceLabel[transaction.source]} · {transaction.description}</Text>
      <Text style={[styles.transactionDetail, isMobile && styles.mobileTransactionText]}>{transaction.date} · {transaction.status}</Text>
    </View>
    <Text style={[styles.transactionAmount, isMobile && styles.mobileTransactionText, transaction.direction === 'in' && styles.amountIn]}>
      {transaction.direction === 'in' ? '+' : '-'}{formatTransactionAmount(transaction.amount, transaction.currency)}
    </Text>
  </Pressable>
);
