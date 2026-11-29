import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Image 
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppStore } from '@/src/store';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LiquidFlowAnimation } from '@/src/components/LiquidFlowAnimation';

export default function TeaserScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { login, continueAsGuest, equipmentList } = useAppStore();

  const handleStartLogin = () => {
    router.push('/login');
  };

  const handleGuestBrowse = () => {
    continueAsGuest();
    router.replace('/(tabs)');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Brand Hero */}
      <View style={styles.heroBox}>
        <View style={styles.logoPill}>
          <Text style={styles.logoText}>RIGR</Text>
        </View>
        <Text style={styles.heroTitle}>{t('teaser.heroTitle')}</Text>
        <Text style={styles.heroSubtitle}>{t('teaser.heroSubtitle')}</Text>
      </View>

      {/* Hydraulic Fluid Flow Simulation */}
      <LiquidFlowAnimation 
        height={66} 
        variant="emerald" 
        label="Fleet Hydraulic Power Stream" 
        pressureBar={250} 
      />

      {/* Highlights / Stats Metrics */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statVal}>{t('teaser.activeMachinesStat')}</Text>
          <Text style={styles.statLabel}>Active Fleet</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statVal}>{t('teaser.verifiedOwnersStat')}</Text>
          <Text style={styles.statLabel}>Verified Owners</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statVal}>{t('teaser.orderVolumeStat')}</Text>
          <Text style={styles.statLabel}>Order Volume</Text>
        </View>
      </View>

      {/* Pillars of RIGR Owner Platform */}
      <View style={styles.pillarsContainer}>
        <Text style={styles.sectionHeading}>Core Fleet & Business Capabilities:</Text>

        <View style={styles.pillarItem}>
          <View style={[styles.iconCircle, { backgroundColor: '#FEF3C7' }]}>
            <Ionicons name="construct" size={20} color="#D97706" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.pillarTitle}>1. Equipment Listing & Status</Text>
            <Text style={styles.pillarDesc}>Real-time availability tracking, technician breakdown dispatch, and certified operator hiring.</Text>
          </View>
        </View>

        <View style={styles.pillarItem}>
          <View style={[styles.iconCircle, { backgroundColor: '#ECFDF5' }]}>
            <Ionicons name="shield-checkmark" size={20} color="#059669" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.pillarTitle}>2. Protected Community & Aliasing</Text>
            <Text style={styles.pillarDesc}>Trade market rates and troubleshoot issues with anonymous handles, automatic phone masking, and zero disintermediation.</Text>
          </View>
        </View>

        <View style={styles.pillarItem}>
          <View style={[styles.iconCircle, { backgroundColor: '#FFEDD5' }]}>
            <Ionicons name="receipt" size={20} color="#EA580C" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.pillarTitle}>3. Rental Orders Pipeline</Text>
            <Text style={styles.pillarDesc}>Direct order milestones (Confirmed ➔ Dispatched ➔ Active on Site ➔ Completed) with payment tracking.</Text>
          </View>
        </View>

        <View style={styles.pillarItem}>
          <View style={[styles.iconCircle, { backgroundColor: '#F3E8FF' }]}>
            <Ionicons name="cube" size={20} color="#7C3AED" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.pillarTitle}>4. Equipment Staging & Parking</Text>
            <Text style={styles.pillarDesc}>Secured yards across India with 24/7 guarded holding slots and quick gate-pass checkout.</Text>
          </View>
        </View>
      </View>

      {/* Sample Fleet Preview Carousel */}
      <Text style={styles.sectionHeading}>{t('teaser.previewFleet')}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.previewScroll}>
        {equipmentList.slice(0, 3).map(eq => (
          <View key={eq.id} style={styles.previewCard}>
            <Image 
              source={{ uri: eq.photos[0] }} 
              style={styles.previewImage} 
            />
            <Text style={styles.previewTitle} numberOfLines={1}>{eq.title}</Text>
            <Text style={styles.previewRate}>₹{(eq.dailyRate).toLocaleString('en-IN')}/day</Text>
            <Text style={styles.previewCity}>{eq.locationCity}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Call To Action Buttons */}
      <View style={styles.ctaBox}>
        <TouchableOpacity 
          style={styles.primaryBtn}
          onPress={handleStartLogin}
          activeOpacity={0.8}
        >
          <Ionicons name="log-in" size={18} color="#FFFFFF" />
          <Text style={styles.primaryBtnText}>{t('teaser.loginCta')}</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.guestBtn}
          onPress={handleGuestBrowse}
          activeOpacity={0.8}
        >
          <Text style={styles.guestBtnText}>{t('teaser.browseGuest')}</Text>
          <Ionicons name="arrow-forward" size={16} color="#475569" />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  heroBox: {
    alignItems: 'center',
    marginVertical: 16,
  },
  logoPill: {
    backgroundColor: '#D97706',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
    marginBottom: 12,
  },
  logoText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0F172A',
    textAlign: 'center',
    lineHeight: 28,
  },
  heroSubtitle: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 18,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
    marginVertical: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  statVal: {
    fontSize: 12,
    fontWeight: '800',
    color: '#D97706',
    textAlign: 'center',
  },
  statLabel: {
    fontSize: 9,
    color: '#64748B',
    marginTop: 2,
    textTransform: 'uppercase',
  },
  pillarsContainer: {
    marginVertical: 10,
  },
  sectionHeading: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 12,
  },
  pillarItem: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillarTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  pillarDesc: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
    lineHeight: 15,
  },
  previewScroll: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  previewCard: {
    width: 140,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 8,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  previewImage: {
    width: '100%',
    height: 80,
    borderRadius: 6,
    marginBottom: 6,
  },
  previewTitle: {
    color: '#0F172A',
    fontSize: 11,
    fontWeight: '700',
  },
  previewRate: {
    color: '#D97706',
    fontSize: 11,
    fontWeight: '800',
    marginTop: 2,
  },
  previewCity: {
    color: '#64748B',
    fontSize: 10,
  },
  ctaBox: {
    gap: 10,
    marginTop: 10,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#D97706',
    paddingVertical: 14,
    borderRadius: 10,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
  },
  guestBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  guestBtnText: {
    color: '#475569',
    fontWeight: '700',
    fontSize: 13,
  }
});
