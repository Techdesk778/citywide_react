export type NetworkStatus = 'online' | 'offline' | 'unknown';

export interface NetworkSnapshot {
  status: NetworkStatus;
  isConnected: boolean;
  isInternetReachable: boolean | null;
}

// API INTEGRATION:
// Install Expo/React Native network connectivity support, then replace this
// placeholder with a listener for online/offline and internet reachability.
// Example:
// import NetInfo from '@react-native-community/netinfo';
// const unsubscribe = NetInfo.addEventListener((state) => {
//   onStatusChange({
//     status: state.isConnected ? 'online' : 'offline',
//     isConnected: state.isConnected ?? false,
//     isInternetReachable: state.isInternetReachable,
//   });
// });
export function getInitialNetworkStatus(): NetworkSnapshot {
  return {
    status: 'unknown',
    isConnected: false,
    isInternetReachable: null,
  };
}
