import React, { useEffect, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { CustomTextInput } from "@/shared/components/CustomTextInput";

const AppText = require("@/components/app-text").default;
import { AppColors } from "@/shared/theme/Colors";
import {
  ESCROW_BANKS,
  ESCROW_CARRIERS,
  ESCROW_CATEGORIES,
  ESCROW_CURRENCIES,
  ESCROW_INSPECTION_HOURS,
  ESCROW_ORIGINS,
  ESCROW_PORTS,
  type EscrowCurrency,
  type EscrowDealKind,
  type EscrowInspectionHours,
  type EscrowRole,
  type NewEscrowForm,
} from "../data/createEscrow";
import {
  formatEscrowAmountInput,
  formatEscrowCurrency,
  getDeliveryReferenceLabel,
  getEscrowDisplayName,
  parseEscrowAmount,
} from "../utils/createEscrow";

interface CreateEscrowStepsProps {
  step: number;
  form: NewEscrowForm;
  onChange: <K extends keyof NewEscrowForm>(
    field: K,
    value: NewEscrowForm[K],
  ) => void;
}

interface ChoiceProps<T extends string | number> {
  label: string;
  options: readonly T[];
  selected: T;
  displayValue?: (value: T) => string;
  onSelect: (value: T) => void;
}

interface ExchangeRateResponse {
  result: "success";
  base_code: "USD";
  time_last_update_utc: string;
  rates: Record<string, number>;
}

function isExchangeRateResponse(value: unknown): value is ExchangeRateResponse {
  if (typeof value !== "object" || value === null) return false;
  const response = value as Record<string, unknown>;
  const rates = response.rates;
  if (
    response.result !== "success" ||
    response.base_code !== "USD" ||
    typeof response.time_last_update_utc !== "string" ||
    Number.isNaN(Date.parse(response.time_last_update_utc)) ||
    typeof rates !== "object" ||
    rates === null
  ) {
    return false;
  }

  const rateValues = rates as Record<string, unknown>;
  return ["NGN", ...ESCROW_CURRENCIES].every((currency) => {
    const rate = rateValues[currency];
    return typeof rate === "number" && Number.isFinite(rate) && rate > 0;
  });
}

function Choice<T extends string | number>({
  label,
  options,
  selected,
  displayValue = (value) => String(value),
  onSelect,
}: ChoiceProps<T>): React.JSX.Element {
  return (
    <View style={styles.group}>
      <AppText style={styles.label}>{label}</AppText>
      <View style={styles.choices}>
        {options.map((option) => {
          const active = option === selected;
          return (
            <Pressable
              key={String(option)}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              onPress={() => onSelect(option)}
              style={[styles.choice, active && styles.choiceActive]}
            >
              <AppText
                style={[styles.choiceText, active && styles.choiceTextActive]}
              >
                {displayValue(option)}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export function CreateEscrowSteps({
  step,
  form,
  onChange,
}: CreateEscrowStepsProps): React.JSX.Element {
  const buyer = form.role === "buyer";
  const amount = parseEscrowAmount(form.amount);
  const [exchangeRates, setExchangeRates] =
    useState<ExchangeRateResponse | null>(null);
  const [exchangeRateError, setExchangeRateError] = useState<string | null>(
    null,
  );
  const [exchangeRateRetry, setExchangeRateRetry] = useState(0);
  const isLoadingExchangeRates =
    form.kind === "international" && !exchangeRates && !exchangeRateError;

  useEffect(() => {
    if (form.kind !== "international") return undefined;

    const controller = new AbortController();
    let isCurrentRequest = true;

    const loadExchangeRates = async (): Promise<void> => {
      try {
        // TODO(api): Replace the client-side FX request with a server-issued, timestamped quote.
        // Example:
        // const quote = await apiRequest<{ id: string; expiresAt: string }>(
        //   '/escrow/quotes',
        //   {
        //     method: 'POST',
        //     body: { baseCurrency: 'USD', targetCurrency: 'NGN' },
        //   },
        // );
        // setEscrowQuote(quote);
        const response = await fetch("https://open.er-api.com/v6/latest/USD", {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Exchange-rate request failed.");

        const payload: unknown = await response.json();
        if (!isExchangeRateResponse(payload)) {
          throw new Error("Exchange-rate response was invalid.");
        }

        if (isCurrentRequest) setExchangeRates(payload);
      } catch {
        if (isCurrentRequest) {
          setExchangeRateError(
            "Today’s exchange rate is unavailable. Try again to see the Naira equivalent.",
          );
        }
      }
    };

    void loadExchangeRates();
    return () => {
      isCurrentRequest = false;
      controller.abort();
    };
  }, [form.kind, exchangeRateRetry]);

  const currencyRate = exchangeRates?.rates[form.currency];
  const nairaPerUnit =
    currencyRate && exchangeRates
      ? exchangeRates.rates.NGN / currencyRate
      : null;
  const nairaEquivalent =
    nairaPerUnit && amount > 0 && Number.isFinite(amount)
      ? amount * nairaPerUnit
      : null;

  switch (step) {
    case 1:
      return (
        <View>
          <AppText style={styles.title}>What kind of deal?</AppText>
          <AppText style={styles.subtitle}>
            Choose where the goods are coming from and your role.
          </AppText>
          <Choice<EscrowDealKind>
            label="Deal location"
            options={["domestic", "international"]}
            selected={form.kind}
            displayValue={(value) =>
              value === "domestic" ? "Within Nigeria" : "From abroad"
            }
            onSelect={(value) => {
              onChange("kind", value);
              if (value === "international") {
                setExchangeRates(null);
                setExchangeRateError(null);
                setExchangeRateRetry((current) => current + 1);
              }
              onChange("currency", value === "domestic" ? "NGN" : "USD");
              onChange("from", "");
              onChange("fromOther", "");
              onChange("to", "");
              onChange("toOther", "");
            }}
          />
          <Choice<EscrowRole>
            label="Your role"
            options={["buyer", "seller"]}
            selected={form.role}
            displayValue={(value) =>
              value === "buyer" ? "I’m buying" : "I’m selling"
            }
            onSelect={(value) => onChange("role", value)}
          />
        </View>
      );
    case 2:
      return (
        <View>
          <AppText style={styles.title}>
            Who is the {buyer ? "seller" : "buyer"}?
          </AppText>
          <AppText style={styles.subtitle}>
            We’ll use this to identify the other person in the deal.
          </AppText>
          <CustomTextInput
            label="Email or Citywide ID"
            value={form.party}
            onChangeText={(value) => onChange("party", value.trimStart())}
            placeholder="name@company.com"
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <AppText style={styles.helper}>
            If the recipient isn’t on Citywide, we’ll send a link to this email
            or the WhatsApp number provided.
          </AppText>
          <CustomTextInput
            label="WhatsApp number (optional)"
            value={form.phone}
            onChangeText={(value) => onChange("phone", value)}
            placeholder="+234 801 234 5678"
            keyboardType="phone-pad"
          />
        </View>
      );
    case 3:
      return (
        <View>
          <AppText style={styles.title}>What’s the deal?</AppText>
          <AppText style={styles.subtitle}>
            Agree on the item, condition, price and inspection time.
          </AppText>
          <CustomTextInput
            label="Item name"
            value={form.title}
            onChangeText={(value) => onChange("title", value)}
            placeholder="e.g. 3 MacBook Pro laptops"
          />
          <Choice<string>
            label="Category"
            options={ESCROW_CATEGORIES}
            selected={form.category}
            onSelect={(value) => onChange("category", value)}
          />
          {form.category === "Other" && (
            <CustomTextInput
              label="Specify category"
              value={form.categoryOther}
              onChangeText={(value) => onChange("categoryOther", value)}
              placeholder="e.g. Furniture"
            />
          )}
          {form.kind === "international" && (
            <Choice<EscrowCurrency>
              label="Price currency"
              options={ESCROW_CURRENCIES}
              selected={form.currency}
              onSelect={(value) => onChange("currency", value)}
            />
          )}
          <CustomTextInput
            label="Price"
            value={form.amount}
            onChangeText={(value) =>
              onChange("amount", formatEscrowAmountInput(value))
            }
            placeholder="0.00"
            keyboardType="decimal-pad"
          />
          {form.kind === "international" && (
            <View style={styles.exchangeRateBox}>
              {isLoadingExchangeRates && (
                <AppText style={styles.exchangeRateText}>
                  Loading today’s exchange rate…
                </AppText>
              )}
              {exchangeRateError && (
                <>
                  <AppText style={styles.exchangeRateError}>
                    {exchangeRateError}
                  </AppText>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => {
                      setExchangeRates(null);
                      setExchangeRateError(null);
                      setExchangeRateRetry((current) => current + 1);
                    }}
                    style={styles.exchangeRateRetry}
                  >
                    <AppText style={styles.exchangeRateRetryText}>
                      Try again
                    </AppText>
                  </Pressable>
                </>
              )}
              {!isLoadingExchangeRates &&
                !exchangeRateError &&
                exchangeRates &&
                nairaPerUnit && (
                  <>
                    {nairaEquivalent !== null && (
                      <AppText style={styles.exchangeRateAmount}>
                        Estimated Naira equivalent to be deducted:{" "}
                        {formatEscrowCurrency(nairaEquivalent, "NGN")}
                      </AppText>
                    )}
                    <AppText style={styles.exchangeRateText}>
                      1 {form.currency} ≈{" "}
                      {formatEscrowCurrency(nairaPerUnit, "NGN")}
                    </AppText>
                    <AppText style={styles.exchangeRateNote}>
                      ExchangeRate-API reference rate · updated{" "}
                      {exchangeRates.time_last_update_utc}
                    </AppText>
                    <AppText style={styles.exchangeRateNote}>
                      Indicative estimate; the final debit may vary due to
                      provider rates or fees.
                    </AppText>
                  </>
                )}
            </View>
          )}
          <CustomTextInput
            label="Product description"
            value={form.description}
            onChangeText={(value) => onChange("description", value)}
            placeholder={`What are you ${buyer ? "buying" : "selling"}?`}
            multiline
          />
          <CustomTextInput
            label="Condition notes"
            value={form.notes}
            onChangeText={(value) => onChange("notes", value)}
            placeholder="New or used? Any marks or faults?"
            multiline
          />
          <Choice<EscrowInspectionHours>
            label="Buyer’s time to check"
            options={ESCROW_INSPECTION_HOURS}
            selected={form.inspectionHours}
            displayValue={(value) => `${value} hours`}
            onSelect={(value) => onChange("inspectionHours", value)}
          />
          {amount > 0 && (
            <AppText style={styles.helper}>
              Entered amount: {formatEscrowCurrency(amount, form.currency)}
            </AppText>
          )}
        </View>
      );
    case 4:
      return (
        <View>
          <AppText style={styles.title}>How will it arrive?</AppText>
          <AppText style={styles.subtitle}>
            Set the delivery route. The seller can add the shipment reference
            when shipping.
          </AppText>
          <Choice<string>
            label="Delivery company"
            options={ESCROW_CARRIERS}
            selected={form.carrier}
            onSelect={(value) => onChange("carrier", value)}
          />
          {form.carrier === "Other" && (
            <CustomTextInput
              label="Delivery company name"
              value={form.carrierOther}
              onChangeText={(value) => onChange("carrierOther", value)}
              placeholder="Who is delivering?"
            />
          )}
          {form.kind === "international" ? (
            <>
              <Choice<string>
                label="Ships from"
                options={ESCROW_ORIGINS}
                selected={form.from}
                onSelect={(value) => onChange("from", value)}
              />
              {form.from === "Other" && (
                <CustomTextInput
                  label="Country it ships from"
                  value={form.fromOther}
                  onChangeText={(value) => onChange("fromOther", value)}
                  placeholder="e.g. Turkey"
                />
              )}
              <Choice<string>
                label="Arrives at"
                options={ESCROW_PORTS}
                selected={form.to}
                onSelect={(value) => onChange("to", value)}
              />
              {form.to === "Other" && (
                <CustomTextInput
                  label="Place of delivery"
                  value={form.toOther}
                  onChangeText={(value) => onChange("toOther", value)}
                  placeholder="Town, address or warehouse"
                />
              )}
            </>
          ) : (
            <>
              <CustomTextInput
                label="From (city)"
                value={form.from}
                onChangeText={(value) => onChange("from", value)}
                placeholder="Lagos"
              />
              <CustomTextInput
                label="To (city)"
                value={form.to}
                onChangeText={(value) => onChange("to", value)}
                placeholder="Abuja"
              />
            </>
          )}
          {form.role === "seller" && (
            <>
              <Choice<string>
                label="Payout bank"
                options={ESCROW_BANKS}
                selected={form.bank}
                onSelect={(value) => {
                  onChange("bank", value);
                  if (value !== "Other") onChange("bankOther", "");
                }}
              />
              {form.bank === "Other" && (
                <CustomTextInput
                  label="Bank name"
                  value={form.bankOther}
                  onChangeText={(value) => onChange("bankOther", value)}
                  placeholder="Enter your bank name"
                />
              )}
              <CustomTextInput
                label="Account number"
                value={form.accountNumber}
                onChangeText={(value) =>
                  onChange(
                    "accountNumber",
                    value.replace(/\D/g, "").slice(0, 10),
                  )
                }
                placeholder="10 digits"
                keyboardType="number-pad"
                maxLength={10}
              />
            </>
          )}
          <CustomTextInput
            label={`${getDeliveryReferenceLabel(form.kind)} (optional)`}
            value={form.waybill}
            onChangeText={(value) => onChange("waybill", value)}
            placeholder="You can add it when shipping"
          />
        </View>
      );
    default:
      return (
        <View>
          <AppText style={styles.title}>Review your escrow</AppText>
          <AppText style={styles.subtitle}>
            Check the details before preparing this escrow request.
          </AppText>
          <View style={styles.reviewCard}>
            <ReviewRow label="Your role" value={buyer ? "Buyer" : "Seller"} />
            <ReviewRow
              label={buyer ? "Seller" : "Buyer"}
              value={form.party.trim()}
            />
            <ReviewRow
              label="Deal"
              value={
                form.kind === "domestic" ? "Within Nigeria" : "International"
              }
            />
            <ReviewRow label="Item" value={form.title.trim()} />
            <ReviewRow
              label="Category"
              value={getEscrowDisplayName(form.category, form.categoryOther)}
            />
            <ReviewRow
              label="Price"
              value={formatEscrowCurrency(amount, form.currency)}
            />
            <ReviewRow
              label="Inspection time"
              value={`${form.inspectionHours} hours`}
            />
            <ReviewRow
              label="Route"
              value={
                form.kind === "international"
                  ? `${getEscrowDisplayName(form.from, form.fromOther)} → ${getEscrowDisplayName(form.to, form.toOther)}`
                  : `${form.from.trim()} → ${form.to.trim()}`
              }
            />
            {form.role === "seller" && (
              <ReviewRow
                label="Payout account"
                value={`${getEscrowDisplayName(form.bank, form.bankOther)} ····${form.accountNumber.slice(-4)}`}
              />
            )}
          </View>
          <AppText style={styles.disclaimer}>
            This creates a local demo escrow only. No payment or notification
            will be sent.
          </AppText>
        </View>
      );
  }
}

function ReviewRow({
  label,
  value,
}: {
  label: string;
  value: string;
}): React.JSX.Element {
  return (
    <View style={styles.reviewRow}>
      <AppText style={styles.reviewLabel}>{label}</AppText>
      <AppText style={styles.reviewValue}>{value || "—"}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    color: AppColors.text,
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 6,
  },
  subtitle: {
    color: AppColors.textMuted,
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 22,
  },
  group: { marginBottom: 18 },
  label: {
    color: AppColors.textSecondary,
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 9,
  },
  choices: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  choice: {
    borderWidth: 1,
    borderColor: AppColors.border,
    borderRadius: 10,
    backgroundColor: AppColors.surface,
    paddingHorizontal: 13,
    paddingVertical: 10,
  },
  choiceActive: {
    borderColor: AppColors.primary,
    backgroundColor: AppColors.infoSurface,
  },
  choiceText: {
    color: AppColors.textSecondary,
    fontSize: 14,
    fontWeight: "500",
  },
  choiceTextActive: { color: AppColors.infoText, fontWeight: "700" },
  helper: {
    color: AppColors.textMuted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: -14,
    marginBottom: 16,
  },
  exchangeRateBox: {
    backgroundColor: AppColors.infoSurface,
    borderWidth: 1,
    borderColor: AppColors.infoBorder,
    borderRadius: 10,
    padding: 12,
    gap: 5,
    marginBottom: 16,
  },
  exchangeRateAmount: {
    color: AppColors.successText,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "700",
  },
  exchangeRateText: { color: AppColors.infoText, fontSize: 13, lineHeight: 19 },
  exchangeRateNote: {
    color: AppColors.textMuted,
    fontSize: 11,
    lineHeight: 16,
  },
  exchangeRateError: {
    color: AppColors.dangerText,
    fontSize: 13,
    lineHeight: 19,
  },
  exchangeRateRetry: { alignSelf: "flex-start", paddingVertical: 5 },
  exchangeRateRetryText: {
    color: AppColors.infoText,
    fontSize: 13,
    fontWeight: "700",
  },
  reviewCard: {
    backgroundColor: AppColors.surface,
    borderWidth: 1,
    borderColor: AppColors.border,
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
  },
  reviewRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 14,
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: AppColors.divider,
  },
  reviewLabel: { color: AppColors.textMuted, fontSize: 13, flexShrink: 0 },
  reviewValue: {
    color: AppColors.textPrimary,
    fontSize: 13,
    fontWeight: "600",
    flexShrink: 1,
    textAlign: "right",
  },
  disclaimer: { color: AppColors.warning, fontSize: 13, lineHeight: 19 },
});
