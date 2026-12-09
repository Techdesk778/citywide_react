import type React from 'react';
import { useAppSelector } from '@/core/reduxHooks';
import { CardInfoScreen } from '@/features/creditCard/screens/CardInfoScreen';

export default function CardInfoRoute(): React.JSX.Element {
  const cardDetails = useAppSelector((state) => state.creditCard.cardDetails);
  const creditLimit = useAppSelector((state) => state.creditFlow.creditLimit);
  const user = useAppSelector((state) => state.auth.currentUser);

  return (
    <CardInfoScreen
      cardDetails={cardDetails}
      creditLimit={creditLimit}
      cardholderName={`${user.firstName} ${user.lastName}`}
    />
  );
}
