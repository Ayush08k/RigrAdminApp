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
    login('+91 98201 12345');
    router.replace('/(tabs)');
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
          <View style={[styles.iconCircle, { backgroundColor: '#F59E0B20' }]}>
            <Ionicons name="construct" size={20} color="#F59E0B" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.pillarTitle}>1. Equipment Listing & Status</Text>
            <Text style={styles.pillarDesc}>Real-time availability tracking, technician breakdown dispatch, and certified operator hiring.</Text>
          </View>
        </View>

        <View style={styles.pillarItem}>
          <View style={[styles.iconCircle, { backgroundColor: '#38BDF820' }]}>
            <Ionicons name="shield-checkmark" size={20} color="#38BDF8" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.pillarTitle}>2. Protected Community & Aliasing</Text>
            <Text style={styles.pillarDesc}>Trade market rates and troubleshoot issues with anonymous handles, automatic phone masking, and zero disintermediation.</Text>
          </View>
        </View>

        <View style={styles.pillarItem}>
          <View style={[styles.iconCircle, { backgroundColor: '#34D39920' }]}>
            <Ionicons name="receipt" size={20} color="#34D399" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.pillarTitle}>3. Rental Orders Pipeline</Text>
            <Text style={styles.pillarDesc}>Direct order milestones (Confirmed ➔ Dispatched ➔ Active on Site ➔ Completed) with payment tracking.</Text>
          </View>
        </View>

        <View style={styles.pillarItem}>
          <View style={[styles.iconCircle, { backgroundColor: '#A855F720' }]}>
            <Ionicons name="cube" size={20} color="#A855F7" />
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
          <Ionicons name="log-in" size={18} color="#0F172A" />
          <Text style={styles.primaryBtnText}>{t('teaser.loginCta')}</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.guestBtn}
          onPress={handleGuestBrowse}
          activeOpacity={0.8}
        >
          <Text style={styles.guestBtnText}>{t('teaser.browseGuest')}</Text>
          <Ionicons name="arrow-forward" size={16} color="#CBD5E1" />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F19',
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
    backgroundColor: '#F59E0B',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
    marginBottom: 12,
  },
  logoText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#0F172A',
    letterSpacing: 2,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#F8FAFC',
    textAlign: 'center',
    lineHeight: 28,
  },
  heroSubtitle: {
    fontSize: 13,
    color: '#94A3B8',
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
    backgroundColor: '#1E293B',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  statVal: {
    fontSize: 12,
    fontWeight: '800',
    color: '#F59E0B',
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
    color: '#F8FAFC',
    marginBottom: 12,
  },
  pillarItem: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: '#1E293B',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#283548',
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
    color: '#F8FAFC',
  },
  pillarDesc: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
    lineHeight: 15,
  },
  previewScroll: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  previewCard: {
    width: 140,
    backgroundColor: '#1E293B',
    borderRadius: 10,
    padding: 8,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#334155',
  },
  previewImage: {
    width: '100%',
    height: 80,
    borderRadius: 6,
    marginBottom: 6,
  },
  previewTitle: {
    color: '#F8FAFC',
    fontSize: 11,
    fontWeight: '700',
  },
  previewRate: {
    color: '#F59E0B',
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
    backgroundColor: '#F59E0B',
    paddingVertical: 14,
    borderRadius: 10,
  },
  primaryBtnText: {
    color: '#0F172A',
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
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
  },
  guestBtnText: {
    color: '#CBD5E1',
    fontWeight: '700',
    fontSize: 13,
  }
});
