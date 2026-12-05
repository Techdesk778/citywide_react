import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface AnimatedIconState {
  animate: boolean;
  visible: boolean;
}

interface AppState {
  activeHomeRoute: string;
  homeMenuOpen: boolean;
  activeEscrowTab: 'active' | 'completed' | 'disputes';
  escrowSearchQuery: string;
  selectedCashById: Record<string, number | null>;
  usageTrendWidths: Record<string, number>;
  passwordVisibility: Record<string, boolean>;
  collapsibleOpen: Record<string, boolean>;
  staticAppBarMenuOpen: boolean;
  colorSchemeHydrated: boolean;
  splashAnimationStarted: boolean;
  splashOverlayVisible: boolean;
  animatedIcons: Record<string, AnimatedIconState>;
}

const initialState: AppState = {
  activeHomeRoute: 'home',
  homeMenuOpen: false,
  activeEscrowTab: 'active',
  escrowSearchQuery: '',
  selectedCashById: {},
  usageTrendWidths: {},
  passwordVisibility: {},
  collapsibleOpen: {},
  staticAppBarMenuOpen: false,
  colorSchemeHydrated: false,
  splashAnimationStarted: false,
  splashOverlayVisible: true,
  animatedIcons: {},
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setActiveHomeRoute(state, action: PayloadAction<string>) {
      state.activeHomeRoute = action.payload;
    },
    setHomeMenuOpen(state, action: PayloadAction<boolean>) {
      state.homeMenuOpen = action.payload;
    },
    setActiveEscrowTab(state, action: PayloadAction<'active' | 'completed' | 'disputes'>) {
      state.activeEscrowTab = action.payload;
    },
    setEscrowSearchQuery(state, action: PayloadAction<string>) {
      state.escrowSearchQuery = action.payload;
    },
    setSelectedCash(state, action: PayloadAction<{ id: string; amount: number | null }>) {
      state.selectedCashById[action.payload.id] = action.payload.amount;
    },
    setUsageTrendWidth(state, action: PayloadAction<{ id: string; width: number }>) {
      state.usageTrendWidths[action.payload.id] = action.payload.width;
    },
    togglePasswordVisibility(state, action: PayloadAction<string>) {
      const id = action.payload;
      state.passwordVisibility[id] = !state.passwordVisibility[id];
    },
    toggleCollapsible(state, action: PayloadAction<string>) {
      const id = action.payload;
      state.collapsibleOpen[id] = !state.collapsibleOpen[id];
    },
    setStaticAppBarMenuOpen(state, action: PayloadAction<boolean>) {
      state.staticAppBarMenuOpen = action.payload;
    },
    setColorSchemeHydrated(state) {
      state.colorSchemeHydrated = true;
    },
    setSplashAnimationStarted(state, action: PayloadAction<boolean>) {
      state.splashAnimationStarted = action.payload;
    },
    setSplashOverlayVisible(state, action: PayloadAction<boolean>) {
      state.splashOverlayVisible = action.payload;
    },
    setAnimatedIconAnimate(state, action: PayloadAction<{ id: string; animate: boolean }>) {
      const icon = state.animatedIcons[action.payload.id] ?? { animate: false, visible: true };
      icon.animate = action.payload.animate;
      state.animatedIcons[action.payload.id] = icon;
    },
    setAnimatedIconVisible(state, action: PayloadAction<{ id: string; visible: boolean }>) {
      const icon = state.animatedIcons[action.payload.id] ?? { animate: false, visible: true };
      icon.visible = action.payload.visible;
      state.animatedIcons[action.payload.id] = icon;
    },
  },
});

export const {
  setActiveHomeRoute,
  setHomeMenuOpen,
  setActiveEscrowTab,
  setEscrowSearchQuery,
  setSelectedCash,
  setUsageTrendWidth,
  togglePasswordVisibility,
  toggleCollapsible,
  setStaticAppBarMenuOpen,
  setColorSchemeHydrated,
  setSplashAnimationStarted,
  setSplashOverlayVisible,
  setAnimatedIconAnimate,
  setAnimatedIconVisible,
} = appSlice.actions;

export default appSlice.reducer;
