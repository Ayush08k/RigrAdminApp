import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppStore } from '../store';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const TopHeader: React.FC = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { language, setLanguage, user, isGuestTeaser } = useAppStore();

  const toggleLang = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  const safeTopPadding = Platform.OS === 'web' ? 8 : Math.max(insets.top, 8);

  const V2_CHIPS = [
    { id: 'quotes', label: t('v2.quotesTitle'), icon: 'trending-up', route: '/quotes' },
    { id: 'spares', label: t('v2.sparesTitle'), icon: 'cart', route: '/spare-parts' },
    { id: 'transport', label: t('v2.sharedTransportTitle'), icon: 'bus', route: '/shared-transport' },
    { id: 'centres', label: t('v2.serviceCentresTitle'), icon: 'map', route: '/service-centres' },
    { id: 'lessons', label: t('v2.lessonsTitle'), icon: 'trophy', route: '/lessons' }
  ];

  return (
    <View style={[styles.wrapper, { paddingTop: safeTopPadding }]}>
      {/* Main Top Bar */}
      <View style={styles.container}>
        <View style={styles.leftRow}>
          <View style={styles.logoBadge}>
            <Text style={styles.logoText}>RIGR</Text>
          </View>
          <View style={styles.titleCol}>
            <Text style={styles.appName}>{t('common.appName')}</Text>
            <Text style={styles.aliasSubtitle}>
              {isGuestTeaser 
                ? 'Guest Mode' 
                : `${user?.aliasName || 'Owner'}`}
            </Text>
          </View>
        </View>

        <View style={styles.rightRow}>
          {/* Language Switcher Button */}
          <TouchableOpacity 
            style={styles.langButton} 
            onPress={toggleLang}
            activeOpacity={0.7}
          >
            <Ionicons name="globe-outline" size={13} color="#0284C7" />
            <Text style={styles.langText}>
              {language === 'en' ? 'हिन्दी' : 'EN'}
            </Text>
          </TouchableOpacity>

          {/* KYC Badge / Action */}
          {!isGuestTeaser && user && (
            <TouchableOpacity 
              style={[
                styles.kycBadge, 
                user.kycStatus === 'verified' ? styles.kycVerified : styles.kycPending
              ]}
              onPress={() => router.push('/kyc')}
              activeOpacity={0.8}
            >
              <Ionicons 
                name={user.kycStatus === 'verified' ? "shield-checkmark" : "time-outline"} 
                size={11} 
                color={user.kycStatus === 'verified' ? "#059669" : "#D97706"} 
              />
              <Text style={[
                styles.kycText,
                { color: user.kycStatus === 'verified' ? "#059669" : "#D97706" }
              ]}>
                {user.kycStatus === 'verified' ? 'KYC ✓' : 'KYC •'}
              </Text>
            </TouchableOpacity>
          )}

          {/* Admin Console Shortcut */}
          <TouchableOpacity 
            style={styles.adminButton}
            onPress={() => router.push('/admin')}
            activeOpacity={0.7}
            accessibilityLabel="Admin Console"
          >
            <Ionicons name="construct-outline" size={15} color="#94A3B8" />
          </TouchableOpacity>
        </View>
      </View>

      {/* V2 Quick Services Carousel Pill Bar */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        contentContainerStyle={styles.chipScroll}
      >
        {V2_CHIPS.map(chip => (
          <TouchableOpacity 
            key={chip.id}
            style={styles.serviceChip}
            onPress={() => router.push(chip.route as any)}
            activeOpacity={0.7}
          >
            <Ionicons name={chip.icon as any} size={11} color="#F59E0B" />
            <Text style={styles.serviceChipText}>{chip.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#0F172A',
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingBottom: 4,
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoBadge: {
    backgroundColor: '#F59E0B',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 5,
  },
  logoText: {
    color: '#0F172A',
    fontWeight: '900',
    fontSize: 12,
    letterSpacing: 0.5,
  },
  titleCol: {
    justifyContent: 'center',
  },
  appName: {
    color: '#F8FAFC',
    fontWeight: '700',
    fontSize: 13,
    lineHeight: 16,
  },
  aliasSubtitle: {
    color: '#94A3B8',
    fontSize: 10,
    lineHeight: 12,
  },
  rightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  langButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#0369A120',
    borderColor: '#0284C7',
    borderWidth: 1,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
  },
  langText: {
    color: '#38BDF8',
    fontSize: 11,
    fontWeight: '600',
  },
  kycBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  kycVerified: {
    backgroundColor: '#064E3B30',
    borderColor: '#059669',
  },
  kycPending: {
    backgroundColor: '#78350F30',
    borderColor: '#D97706',
  },
  kycText: {
    fontSize: 10,
    fontWeight: '700',
  },
  adminButton: {
    padding: 5,
    borderRadius: 6,
    backgroundColor: '#1E293B',
  },
  chipScroll: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    gap: 6,
  },
  serviceChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#1E293B',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  serviceChipText: {
    color: '#CBD5E1',
    fontSize: 10,
    fontWeight: '600',
  }
});
