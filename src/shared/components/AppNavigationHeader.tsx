import React from 'react';
import { Alert, Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { navFooter, navItems } from '@/features/home/data/data';
import type { RouteKey } from '@/features/home/data/types';
import { setActiveHomeRoute, setHomeMenuOpen } from '@/core/appSlice';
import { useAppDispatch, useAppSelector } from '@/core/reduxHooks';
import { CitywideLogo } from '@/shared/components/CitywideLogo';
import { NavMenu } from '@/shared/components/NavMenu';
import { styles } from '@/shared/styles/AppNavigationHeader.styles';

interface AppNavigationHeaderProps {
  activeKey: RouteKey;
  onSelectRoute: (key: RouteKey) => void;
  onLogoPress?: () => void;
}

export const AppNavigationHeader = ({
  activeKey,
  onSelectRoute,
  onLogoPress,
}: AppNavigationHeaderProps): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const menuOpen = useAppSelector((state) => state.app.homeMenuOpen);

  const handleSelect = (key: RouteKey) => {
    dispatch(setActiveHomeRoute(key));
    dispatch(setHomeMenuOpen(false));
    onSelectRoute(key);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <CitywideLogo
          title="Citywide"
          subtitle="Credit & Escrow"
          variant="navigation"
          onPress={onLogoPress}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          accessibilityState={{ expanded: menuOpen }}
          onPress={() => dispatch(setHomeMenuOpen(!menuOpen))}
          style={styles.menuToggle}
        >
          <Ionicons
            name={menuOpen ? 'close' : 'menu'}
            size={24}
            style={styles.menuIcon}
          />
        </Pressable>
      </View>
      {menuOpen && (
        <View style={styles.menuPopover}>
          <NavMenu
            items={navItems}
            activeKey={activeKey}
            onSelect={handleSelect}
            variant="dropdown"
            footerItem={{ ...navFooter, onPress: () => Alert.alert('Contact us') }}
          />
        </View>
      )}
    </View>
  );
};
