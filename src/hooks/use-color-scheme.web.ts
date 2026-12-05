import { useEffect } from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';
import { setColorSchemeHydrated } from '@/core/appSlice';
import { useAppDispatch, useAppSelector } from '@/core/reduxHooks';

/**
 * To support static rendering, this value needs to be re-calculated on the client side for web
 */
export function useColorScheme() {
  const dispatch = useAppDispatch();
  const hasHydrated = useAppSelector((state) => state.app.colorSchemeHydrated);

  useEffect(() => {
    dispatch(setColorSchemeHydrated());
  }, [dispatch]);

  const colorScheme = useRNColorScheme();

  if (hasHydrated) {
    return colorScheme;
  }

  return 'light';
}
