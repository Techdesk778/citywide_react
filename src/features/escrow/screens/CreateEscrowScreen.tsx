import AppText from "@/components/app-text";
import { setActiveEscrowTab, setEscrowSearchQuery } from "@/core/appSlice";
import { useAppDispatch } from "@/core/reduxHooks";
import { AppNavigationHeader } from "@/shared/components/AppNavigationHeader";
import { CustomButton } from "@/shared/components/CustomButton";
import { AppColors } from "@/shared/theme/Colors";
import { nanoid } from "@reduxjs/toolkit";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { styles } from "../styles/createEscrowScreen.styles";
import { SafeAreaView } from "react-native-safe-area-context";
import { CreateEscrowSteps } from "../components/CreateEscrowSteps";
import {
  ESCROW_TOTAL_STEPS,
  INITIAL_NEW_ESCROW_FORM,
  type NewEscrowForm,
} from "../data/createEscrow";
import { addEscrowDeal } from "../redux/escrowSlice";
import { getEscrowStepError, isEscrowStepValid } from "../utils/createEscrow";

export function CreateEscrowScreen(): React.JSX.Element {
  // API INTEGRATION:
  // POST /escrow/quotes, then POST /escrow/deals with quoteId and idempotencyKey.
  // Screen handoff example:
  // const deal = await apiRequest('/escrow/deals', { method: 'POST', body, idempotencyKey });
  // dispatch(addEscrowDeal(deal));
  // router.replace({
  //   pathname: '/escrow/[dealId]',
  //   params: { dealId: deal.id, mode: 'deal' },
  // });
  const dispatch = useAppDispatch();
  const { width } = useWindowDimensions();
  const isMobile = width < 600;
  const [form, setForm] = useState<NewEscrowForm>(INITIAL_NEW_ESCROW_FORM);
  const [step, setStep] = useState(1);
  const [showError, setShowError] = useState(false);

  const updateForm = <K extends keyof NewEscrowForm>(
    field: K,
    value: NewEscrowForm[K],
  ): void => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const continueStep = (): void => {
    if (!isEscrowStepValid(step, form)) {
      setShowError(true);
      return;
    }
    setShowError(false);
    if (step === ESCROW_TOTAL_STEPS) {
      dispatch(setActiveEscrowTab("active"));
      dispatch(setEscrowSearchQuery(""));
      // API INTEGRATION: POST /escrow/deals with an idempotency key.
      // Example:
      // const quote = await apiClient.post('/escrow/quotes', {
      //   amount: form.amount,
      //   currency: form.currency,
      // });
      // const deal = await apiClient.post('/escrow/deals', {
      //   ...form,
      //   quoteId: quote.id,
      // }, { idempotencyKey });
      // dispatch(addEscrowDeal(deal));
      // TODO(api): Create the escrow remotely and hydrate the returned deal into Redux.
      dispatch(
        addEscrowDeal({
          id: nanoid(),
          form,
          creatorRole: form.role,
          pendingForRole: form.role === "buyer" ? "seller" : "buyer",
          status: "pending",
          createdAt: new Date().toISOString(),
        }),
      );
      router.replace("/escrow");
      return;
    }
    setStep((current) => Math.min(current + 1, ESCROW_TOTAL_STEPS));
  };

  const backStep = (): void => {
    setShowError(false);
    setStep((current) => Math.max(current - 1, 1));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <AppNavigationHeader
        activeKey="escrow"
        onSelectRoute={(key) => {
          if (key === "home") router.push("/home");
          if (key === "escrow") router.replace("/escrow");
          if (key === "account") router.push("/account");
          if (key === "creditCard") router.push("/creditflow");
          if (key === "profile") router.push("/profile");
        }}
      />
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          isMobile && styles.mobileScrollContent,
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.container, isMobile && styles.mobileContainer]}>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.back()}
            style={styles.backLink}
          >
            <AppText style={styles.backLinkText}>‹ Back to escrow</AppText>
          </Pressable>

          <View
            style={[styles.pageHeading, isMobile && styles.mobilePageHeading]}
          >
            <AppText style={styles.eyebrow}>NEW ESCROW</AppText>
            <AppText
              style={[styles.pageTitle, isMobile && styles.mobilePageTitle]}
            >
              Create a protected deal
            </AppText>
            <AppText
              style={[
                styles.pageSubtitle,
                isMobile && styles.mobilePageSubtitle,
              ]}
            >
              Agree on the details. Funds stay protected until the buyer
              approves.
            </AppText>
          </View>

          <View style={[styles.card, isMobile && styles.mobileCard]}>
            <View
              style={[
                styles.progressHeader,
                isMobile && styles.mobileProgressHeader,
              ]}
            >
              <AppText style={styles.stepLabel}>
                Step {step} of {ESCROW_TOTAL_STEPS}
              </AppText>
              <AppText style={styles.stepName}>
                {
                  [
                    "Deal type",
                    "Other party",
                    "Item details",
                    "Delivery",
                    "Review",
                  ][step - 1]
                }
              </AppText>
            </View>
            <View style={styles.progressTrack}>
              {Array.from({ length: ESCROW_TOTAL_STEPS }, (_, index) => (
                <View
                  key={index}
                  style={[
                    styles.progressSegment,
                    index < step && styles.progressSegmentActive,
                  ]}
                />
              ))}
            </View>
            <CreateEscrowSteps step={step} form={form} onChange={updateForm} />
            {showError && (
              <AppText accessibilityRole="alert" style={styles.error}>
                {getEscrowStepError(step, form)}
              </AppText>
            )}
            <View style={[styles.actions, isMobile && styles.mobileActions]}>
              {step > 1 && (
                <Pressable
                  accessibilityRole="button"
                  onPress={backStep}
                  style={[
                    styles.backButton,
                    isMobile && styles.mobileBackButton,
                  ]}
                >
                  <AppText style={styles.backButtonText}>Back</AppText>
                </Pressable>
              )}
              <CustomButton
                title={
                  step === ESCROW_TOTAL_STEPS
                    ? "Create pending escrow"
                    : "Continue"
                }
                showArrow={step !== ESCROW_TOTAL_STEPS}
                onPress={continueStep}
                style={[
                  styles.continueButton,
                  isMobile && styles.mobileContinueButton,
                ]}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

