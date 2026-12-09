import type React from 'react';
import { useAppSelector } from '@/core/reduxHooks';
import { CardSettingsScreen } from '@/features/creditCard/screens/CardSettingsScreen';

export default function CardSettingsRoute(): React.JSX.Element {
  const cardDetails = useAppSelector((state) => state.creditCard.cardDetails);
  const creditLimit = useAppSelector((state) => state.creditFlow.creditLimit);

  return <CardSettingsScreen cardDetails={cardDetails} creditLimit={creditLimit} />;
}
