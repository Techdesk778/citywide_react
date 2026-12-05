import React from "react";
import { styles } from "@/styles";
import { View, TouchableOpacity } from "react-native";
import { Apple, Play, Star } from "lucide-react-native";
import AppText from "@/components/app-text";

export default function FooterSection(): React.JSX.Element {
  return (
    <View style={styles.footerSection}>
      <AppText font="mono" style={styles.eyebrowText}>
        GET THE CITYWIDE MOBILE APP
      </AppText>

      <View style={styles.badgesAndRatingWrapper}>
        {/*store Badges Row */}

        <View style={styles.storeRow}>
          {/*Apple store badge */}

          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.storeBadge}
            onPress={() => console.log("App store pressed")}
          >
            <Apple size={20} color="#FFFFFF" style={styles.storeIcon} />
            <View>
              <AppText style={styles.storeLabelSmall}>DOWNLOAD ON THE</AppText>
              <AppText style={styles.storeLabelLarge}>App Store</AppText>
            </View>
          </TouchableOpacity>

          {/* google playStore*/}

          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.storeBadge}
            onPress={() => console.log("App store pressed")}
          >
            <Play size={17} color="#FFFFFF" style={styles.storeIcon} />
            <View>
              <AppText style={styles.storeLabelSmall}>GET IT ON</AppText>
              <AppText style={styles.storeLabelLarge}>GOOGLE PLAY</AppText>
            </View>
          </TouchableOpacity>
        </View>
        {/* 5 star ratings */}

        <View style={styles.ratingContainer}>
          <View style={styles.starsRow}>
            {[...Array(5)].map((_, idx) => (
              <Star
                key={idx}
                size={12}
                color="#FBBF24"
                style={styles.starIcon}
              />
            ))}
          </View>
          <AppText style={styles.ratingScore}>4.9/5</AppText>
          <AppText style={styles.reviewCount}>(25k+ reviews)</AppText>
        </View>
      </View>
    </View>
  );
}
