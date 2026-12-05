import { Slot, router } from 'expo-router';
import { useEffect } from 'react';
import { useAppSelector } from '@/core/reduxHooks';

export default function ProtectedLayout(): React.JSX.Element {
  const currentUser = useAppSelector((state) => state.auth.currentUser);

  useEffect(() => {
    // API INTEGRATION:
    // Replace this demo check with GET /auth/session or restored server session data.
    // redirect('/login') must happen before protected children render.
    // This placeholder is intentionally open while MOCK_USER demo state exists.
    if (!currentUser) {
      router.replace('/login');
    }
  }, [currentUser]);

  return <Slot />;
}
