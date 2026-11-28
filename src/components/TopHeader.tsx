import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppStore } from '../store';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const TopHeader: React.FC = () => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { language, setLanguage, user, isGuestTeaser } = useAppStore();

  const toggleLang = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  const safeTopPadding = Platform.OS === 'web' ? 8 : Math.max(insets.top, 8);

  return (
    <View style={[styles.container, { paddingTop: safeTopPadding }]}>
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
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingBottom: 8,
    backgroundColor: '#0F172A',
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoBadge: {
    backgroundColor: '#F59E0B',
    paddingHorizontal: 7,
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
  },
  langButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#0369A120',
    borderColor: '#0284C7',
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  langText: {
    color: '#38BDF8',
    fontSize: 11,
    fontWeight: '700',
  }
});
