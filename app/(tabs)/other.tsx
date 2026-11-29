import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity 
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppStore } from '@/src/store';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function OtherScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { 
    user, 
    userRewardPoints, 
    logout, 
    language,
    showAlert
  } = useAppStore();
  const isHindi = language === 'hi';

  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Screen Title */}
      <View style={styles.actionBar}>
        <Text style={styles.sectionTitle}>{isHindi ? 'अन्य' : 'Other'}</Text>
      </View>

      {/* 1. Profile & KYC Status Card */}
      <Text style={styles.sectionHeader}>{isHindi ? 'मालिक प्रोफ़ाइल और सत्यापन' : 'Owner Profile & Verification'}</Text>
      <View style={styles.profileCard}>
        <View style={styles.profileHeader}>
          <View style={styles.avatarCircle}>
            <Ionicons name="person" size={24} color="#D97706" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.businessTitle}>{user?.businessName || 'Fleet Owner'}</Text>
            <Text style={styles.aliasSubtitle}>Community Alias: <Text style={{ color: '#D97706', fontWeight: '800' }}>{user?.aliasName}</Text></Text>
            <Text style={styles.phoneText}>Mobile: {user?.phoneNumber}</Text>
          </View>
          <View style={[
            styles.kycStatusBadge,
            user?.kycStatus === 'verified' ? styles.statusVerified : styles.statusPending
          ]}>
            <Ionicons 
              name={user?.kycStatus === 'verified' ? "shield-checkmark" : "time-outline"} 
              size={12} 
              color={user?.kycStatus === 'verified' ? "#059669" : "#D97706"} 
            />
            <Text style={[
              styles.kycStatusText,
              { color: user?.kycStatus === 'verified' ? "#059669" : "#D97706" }
            ]}>
              {user?.kycStatus === 'verified' ? 'VERIFIED' : 'PENDING'}
            </Text>
          </View>
        </View>

        {/* KYC Verification Link */}
        <TouchableOpacity 
          style={styles.kycActionBtn}
          onPress={() => router.push('/kyc')}
          activeOpacity={0.8}
        >
          <View style={styles.btnLeft}>
            <Ionicons name="shield-checkmark" size={16} color="#059669" />
            <Text style={styles.kycActionText}>Business Verification & Documents</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
        </TouchableOpacity>
      </View>

      {/* SECTION 1: Quotes, Tenders & Operations */}
      <Text style={styles.sectionHeader}>{isHindi ? 'कोट्स, निविदाएं और प्रशासन' : 'Quotes, Tenders & Operations'}</Text>
      <View style={styles.groupCard}>
        <TouchableOpacity 
          style={styles.menuRow}
          onPress={() => router.push('/quotes')}
          activeOpacity={0.7}
        >
          <View style={[styles.menuIconBox, { backgroundColor: '#F59E0B15' }]}>
            <Ionicons name="trending-up" size={18} color="#D97706" />
          </View>
          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>{t('services.quotesTitle')}</Text>
            <Text style={styles.menuDesc}>Bid on open highway & metro tenders, track bid history & view Order ROI</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity 
          style={styles.menuRow}
          onPress={() => router.push('/admin')}
          activeOpacity={0.7}
        >
          <View style={[styles.menuIconBox, { backgroundColor: '#10B98115' }]}>
            <Ionicons name="construct" size={18} color="#059669" />
          </View>
          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>Operations Console (Admin)</Text>
            <Text style={styles.menuDesc}>Back-office KYC document approval, flagged post queue & technician dispatcher</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
        </TouchableOpacity>
      </View>

      {/* SECTION 2: Spare Parts & Logistics */}
      <Text style={styles.sectionHeader}>{isHindi ? 'स्पेयर पार्ट्स, ट्रेलर और वर्कशॉप' : 'Spare Parts, Trailers & Workshops'}</Text>
      <View style={styles.groupCard}>
        <TouchableOpacity 
          style={styles.menuRow}
          onPress={() => router.push('/spare-parts')}
          activeOpacity={0.7}
        >
          <View style={[styles.menuIconBox, { backgroundColor: '#A855F715' }]}>
            <Ionicons name="cart" size={18} color="#9333EA" />
          </View>
          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>{t('services.sparesTitle')}</Text>
            <Text style={styles.menuDesc}>Send RFQs, trade surplus unused parts with owners & download factory manuals</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity 
          style={styles.menuRow}
          onPress={() => router.push('/shared-transport')}
          activeOpacity={0.7}
        >
          <View style={[styles.menuIconBox, { backgroundColor: '#10B98115' }]}>
            <Ionicons name="bus" size={18} color="#059669" />
          </View>
          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>{t('services.sharedTransportTitle')}</Text>
            <Text style={styles.menuDesc}>Cut mobilization expenses by booking space on returning empty low-bed trailers</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity 
          style={styles.menuRow}
          onPress={() => router.push('/service-centres')}
          activeOpacity={0.7}
        >
          <View style={[styles.menuIconBox, { backgroundColor: '#EC489915' }]}>
            <Ionicons name="map" size={18} color="#DB2777" />
          </View>
          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>{t('services.serviceCentresTitle')} & Map</Text>
            <Text style={styles.menuDesc}>Verified heavy machinery workshops, regional GPS map & highway operating alerts</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
        </TouchableOpacity>
      </View>

      {/* SECTION 3: Knowledge, Rewards & Overview */}
      <Text style={styles.sectionHeader}>{isHindi ? 'सीख, शोकेस और गुणवत्ता मानक' : 'Masterclasses, Showcase & Standards'}</Text>
      <View style={styles.groupCard}>
        <TouchableOpacity 
          style={styles.menuRow}
          onPress={() => router.push('/lessons')}
          activeOpacity={0.7}
        >
          <View style={[styles.menuIconBox, { backgroundColor: '#F59E0B15' }]}>
            <Ionicons name="trophy" size={18} color="#D97706" />
          </View>
          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>{t('services.lessonsTitle')}</Text>
            <Text style={styles.menuDesc}>Daily equipment care lessons & prize quiz ({userRewardPoints} Points Earned)</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity 
          style={styles.menuRow}
          onPress={() => router.push('/teaser')}
          activeOpacity={0.7}
        >
          <View style={[styles.menuIconBox, { backgroundColor: '#F59E0B15' }]}>
            <Ionicons name="sparkles" size={18} color="#D97706" />
          </View>
          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>Platform Showcase & Teaser</Text>
            <Text style={styles.menuDesc}>Explore the public guest preview with active machinery stats</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity 
          style={styles.menuRow}
          onPress={() => router.push('/modal')}
          activeOpacity={0.7}
        >
          <View style={[styles.menuIconBox, { backgroundColor: '#64748B15' }]}>
            <Ionicons name="shield-outline" size={18} color="#475569" />
          </View>
          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>Platform Quality Standards</Text>
            <Text style={styles.menuDesc}>Guidelines for privacy protection and verified contractor transactions</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
        </TouchableOpacity>

        <View style={styles.divider} />

        {/* SECTION 4: Account Management */}
        <TouchableOpacity 
          style={styles.menuRow}
          onPress={() => {
            logout();
            router.replace('/login');
          }}
          activeOpacity={0.7}
        >
          <View style={[styles.menuIconBox, { backgroundColor: '#EF444415' }]}>
            <Ionicons name="log-out-outline" size={18} color="#DC2626" />
          </View>
          <View style={styles.menuInfo}>
            <Text style={[styles.menuTitle, { color: '#DC2626' }]}>{isHindi ? 'लॉग आउट / खाता बदलें' : 'Log Out / Switch Account'}</Text>
            <Text style={styles.menuDesc}>{isHindi ? 'वर्तमान प्रोफ़ाइल से बाहर निकलें और लॉगिन पृष्ठ पर जाएं' : 'Sign out of current owner profile and return to login page'}</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
        </TouchableOpacity>
      </View>
    </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 40,
  },
  actionBar: {
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: 0.3,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#FDE68A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  businessTitle: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '800',
  },
  aliasSubtitle: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 2,
  },
  phoneText: {
    color: '#94A3B8',
    fontSize: 10,
    marginTop: 1,
  },
  kycStatusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  statusVerified: {
    backgroundColor: '#D1FAE5',
    borderColor: '#A7F3D0',
  },
  statusPending: {
    backgroundColor: '#FEF3C7',
    borderColor: '#FDE68A',
  },
  kycStatusText: {
    fontSize: 9,
    fontWeight: '800',
  },
  kycActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  btnLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  kycActionText: {
    color: '#1E293B',
    fontSize: 12,
    fontWeight: '600',
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
    marginLeft: 4,
  },
  groupCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 12,
  },
  menuIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuInfo: {
    flex: 1,
  },
  menuTitle: {
    color: '#0F172A',
    fontSize: 13,
    fontWeight: '700',
  },
  menuDesc: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 2,
    lineHeight: 15,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginLeft: 60,
  },
});
