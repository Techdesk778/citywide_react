import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import type { UserProfile } from '@/shared/types/user';
import {
  KYC_VERIFICATION_STEPS,
  type KycHomeAddress,
  type KycVerificationStep,
} from '../redux/kycSlice';

const STORAGE_KEY = 'citywide.verified-kyc.v1';

export interface PersistedKycSnapshot {
  user: UserProfile;
  status: 'verified';
  verification: Record<KycVerificationStep, true>;
  homeAddress: KycHomeAddress;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isUserProfile(value: unknown): value is UserProfile {
  return isRecord(value)
    && typeof value.firstName === 'string'
    && typeof value.lastName === 'string'
    && typeof value.initials === 'string'
    && value.tier === 'Tier 2'
    && (value.email === undefined || typeof value.email === 'string')
    && (value.phoneNumber === undefined || typeof value.phoneNumber === 'string');
}

function parseSnapshot(serialized: string): PersistedKycSnapshot {
  let value: unknown;
  try {
    value = JSON.parse(serialized);
  } catch {
    throw new Error('Saved verification data could not be read.');
  }

  if (!isRecord(value) || !isRecord(value.verification) || !isUserProfile(value.user)) {
    throw new Error('Saved verification data is incomplete.');
  }

  const { user, verification } = value;
  const savedAddress = isRecord(value.homeAddress)
    && typeof value.homeAddress.streetAddress === 'string'
    && typeof value.homeAddress.city === 'string'
    ? {
        streetAddress: value.homeAddress.streetAddress,
        city: value.homeAddress.city,
      }
    : { streetAddress: '', city: '' };
  const allChecksVerified = KYC_VERIFICATION_STEPS.every((step) => verification[step] === true);

  if (value.status !== 'verified' || !allChecksVerified) {
    throw new Error('Saved verification data is invalid.');
  }

  return {
    user,
    status: 'verified',
    verification: {
      bvn: true,
      nin: true,
      address: true,
      utilityBill: true,
      face: true,
    },
    homeAddress: savedAddress,
  };
}

export async function loadPersistedKycSnapshot(): Promise<PersistedKycSnapshot | null> {
  const serialized = Platform.OS === 'web'
    ? globalThis.localStorage?.getItem(STORAGE_KEY) ?? null
    : await SecureStore.getItemAsync(STORAGE_KEY);
  return serialized ? parseSnapshot(serialized) : null;
}

export async function savePersistedKycSnapshot(snapshot: PersistedKycSnapshot): Promise<void> {
  const serialized = JSON.stringify(snapshot);
  if (Platform.OS === 'web') {
    if (!globalThis.localStorage) {
      throw new Error('Browser storage is not available.');
    }
    globalThis.localStorage.setItem(STORAGE_KEY, serialized);
    return;
  }
  await SecureStore.setItemAsync(STORAGE_KEY, serialized);
}

export async function clearPersistedKycSnapshot(): Promise<void> {
  if (Platform.OS === 'web') {
    globalThis.localStorage?.removeItem(STORAGE_KEY);
    return;
  }
  await SecureStore.deleteItemAsync(STORAGE_KEY);
}
