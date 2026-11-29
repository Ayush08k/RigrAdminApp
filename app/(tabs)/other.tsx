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
import { LiquidFlowAnimation } from '@/src/components/LiquidFlowAnimation';

export default function OtherScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { 
    user, 
    userRewardPoints, 
    logout, 
    language,
    transitionAnimation,
    setTransitionAnimation,
    showAlert
  } = useAppStore();
  const isHindi = language === 'hi';

  return (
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
            <Ionicons name="person" size={24} color="#F59E0B" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.businessTitle}>{user?.businessName || 'Fleet Owner'}</Text>
            <Text style={styles.aliasSubtitle}>Community Alias: <Text style={{ color: '#F59E0B', fontWeight: '800' }}>{user?.aliasName}</Text></Text>
            <Text style={styles.phoneText}>Mobile: {user?.phoneNumber}</Text>
          </View>
          <View style={[
            styles.kycStatusBadge,
            user?.kycStatus === 'verified' ? styles.statusVerified : styles.statusPending
          ]}>
            <Ionicons 
              name={user?.kycStatus === 'verified' ? "shield-checkmark" : "time-outline"} 
              size={12} 
              color={user?.kycStatus === 'verified' ? "#34D399" : "#FBBF24"} 
            />
            <Text style={[
              styles.kycStatusText,
              { color: user?.kycStatus === 'verified' ? "#34D399" : "#FBBF24" }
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
            <Ionicons name="shield-checkmark" size={16} color="#34D399" />
            <Text style={styles.kycActionText}>Business Verification & Documents</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#64748B" />
        </TouchableOpacity>
      </View>

      {/* Auxiliary Hydraulic Stream Telemetry */}
      <LiquidFlowAnimation 
        height={54} 
        variant="cyan" 
        label="Auxiliary Hydraulic Stream" 
        pressureBar={190} 
      />

      {/* SECTION 1: Quotes, Tenders & Operations */}
      <Text style={styles.sectionHeader}>{isHindi ? 'कोट्स, निविदाएं और प्रशासन' : 'Quotes, Tenders & Operations'}</Text>
      <View style={styles.groupCard}>
        <TouchableOpacity 
          style={styles.menuRow}
          onPress={() => router.push('/quotes')}
          activeOpacity={0.7}
        >
          <View style={[styles.menuIconBox, { backgroundColor: '#F59E0B20' }]}>
            <Ionicons name="trending-up" size={18} color="#F59E0B" />
          </View>
          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>{t('services.quotesTitle')}</Text>
            <Text style={styles.menuDesc}>Bid on open highway & metro tenders, track bid history & view Order ROI</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#64748B" />
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity 
          style={styles.menuRow}
          onPress={() => router.push('/admin')}
          activeOpacity={0.7}
        >
          <View style={[styles.menuIconBox, { backgroundColor: '#38BDF820' }]}>
            <Ionicons name="construct" size={18} color="#38BDF8" />
          </View>
          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>Operations Console (Admin)</Text>
            <Text style={styles.menuDesc}>Back-office KYC document approval, flagged post queue & technician dispatcher</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#64748B" />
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
          <View style={[styles.menuIconBox, { backgroundColor: '#A855F720' }]}>
            <Ionicons name="cart" size={18} color="#A855F7" />
          </View>
          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>{t('services.sparesTitle')}</Text>
            <Text style={styles.menuDesc}>Send RFQs, trade surplus unused parts with owners & download factory manuals</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#64748B" />
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity 
          style={styles.menuRow}
          onPress={() => router.push('/shared-transport')}
          activeOpacity={0.7}
        >
          <View style={[styles.menuIconBox, { backgroundColor: '#34D39920' }]}>
            <Ionicons name="bus" size={18} color="#34D399" />
          </View>
          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>{t('services.sharedTransportTitle')}</Text>
            <Text style={styles.menuDesc}>Cut mobilization expenses by booking space on returning empty low-bed trailers</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#64748B" />
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity 
          style={styles.menuRow}
          onPress={() => router.push('/service-centres')}
          activeOpacity={0.7}
        >
          <View style={[styles.menuIconBox, { backgroundColor: '#EC489920' }]}>
            <Ionicons name="map" size={18} color="#EC4899" />
          </View>
          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>{t('services.serviceCentresTitle')} & Map</Text>
            <Text style={styles.menuDesc}>Verified heavy machinery workshops, regional GPS map & highway operating alerts</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#64748B" />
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
          <View style={[styles.menuIconBox, { backgroundColor: '#F59E0B20' }]}>
            <Ionicons name="trophy" size={18} color="#F59E0B" />
          </View>
          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>{t('services.lessonsTitle')}</Text>
            <Text style={styles.menuDesc}>Daily equipment care lessons & prize quiz ({userRewardPoints} Points Earned)</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#64748B" />
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity 
          style={styles.menuRow}
          onPress={() => router.push('/teaser')}
          activeOpacity={0.7}
        >
          <View style={[styles.menuIconBox, { backgroundColor: '#0284C720' }]}>
            <Ionicons name="sparkles" size={18} color="#38BDF8" />
          </View>
          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>Platform Showcase & Teaser</Text>
            <Text style={styles.menuDesc}>Explore the public guest preview with active machinery stats</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#64748B" />
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity 
          style={styles.menuRow}
          onPress={() => router.push('/modal')}
          activeOpacity={0.7}
        >
          <View style={[styles.menuIconBox, { backgroundColor: '#64748B20' }]}>
            <Ionicons name="shield-outline" size={18} color="#94A3B8" />
          </View>
          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>Platform Quality Standards</Text>
            <Text style={styles.menuDesc}>Guidelines for privacy protection and verified contractor transactions</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#64748B" />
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
          <View style={[styles.menuIconBox, { backgroundColor: '#EF444420' }]}>
            <Ionicons name="log-out-outline" size={18} color="#EF4444" />
          </View>
          <View style={styles.menuInfo}>
            <Text style={[styles.menuTitle, { color: '#F87171' }]}>{isHindi ? 'लॉग आउट / खाता बदलें' : 'Log Out / Switch Account'}</Text>
            <Text style={styles.menuDesc}>{isHindi ? 'वर्तमान प्रोफ़ाइल से बाहर निकलें और लॉगिन पृष्ठ पर जाएं' : 'Sign out of current owner profile and return to login page'}</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#64748B" />
        </TouchableOpacity>
      </View>

      {/* SECTION 5: App Experience & Transition Style */}
      <Text style={styles.sectionHeader}>{isHindi ? 'ऐप संक्रमण शैली' : 'Screen Transition Style'}</Text>
      <View style={styles.transitionCard}>
        <View style={styles.transitionHeader}>
          <Ionicons name="swap-horizontal" size={18} color="#F59E0B" />
          <Text style={styles.transitionTitle}>
            {isHindi ? 'सक्रिय स्क्रीन संक्रमण' : 'Active Navigation Transition'}
          </Text>
        </View>
        <Text style={styles.transitionSubtitle}>
          {isHindi 
            ? 'पूरी ऐप में स्क्रीन बदलने का एनीमेशन चुनें:' 
            : 'Select how screens animate when navigating across the complete app:'}
        </Text>
        <View style={styles.transitionGrid}>
          {[
            { 
              id: 'slide_from_right', 
              label: isHindi ? 'स्मूथ स्लाइड' : 'Slide Right', 
              desc: isHindi ? 'मानक स्लाइड' : 'Native Push (Default)',
              icon: 'arrow-forward-outline' 
            },
            { 
              id: 'fade_from_bottom', 
              label: isHindi ? 'मटेरियल लिफ्ट' : 'Material Lift', 
              desc: isHindi ? 'ऊपर की ओर फेड' : 'Fade From Bottom',
              icon: 'arrow-up-outline' 
            },
            { 
              id: 'fade', 
              label: isHindi ? 'क्रॉसफेड' : 'Crossfade', 
              desc: isHindi ? 'शांत फेड' : 'Subtle Dissolve',
              icon: 'aperture-outline' 
            },
            { 
              id: 'slide_from_bottom', 
              label: isHindi ? 'बॉटम स्लाइड' : 'Bottom Slide', 
              desc: isHindi ? 'नीचे से ऊपर' : 'Fluid Sheet Rise',
              icon: 'chevron-up-circle-outline' 
            },
          ].map((item) => {
            const isSelected = transitionAnimation === item.id;
            return (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.transitionOption,
                  isSelected && styles.transitionOptionActive,
                ]}
                onPress={() => {
                  setTransitionAnimation(item.id as any);
                  showAlert(
                    'Transition Style Updated',
                    `App transition style is now set to ${item.label}. Test it by opening any section.`,
                    'success'
                  );
                }}
                activeOpacity={0.7}
              >
                <View style={styles.optionTopRow}>
                  <Ionicons 
                    name={item.icon as any} 
                    size={16} 
                    color={isSelected ? '#F59E0B' : '#64748B'} 
                  />
                  {isSelected && (
                    <Ionicons name="checkmark-circle" size={14} color="#F59E0B" />
                  )}
                </View>
                <Text style={[styles.optionLabel, isSelected && styles.optionLabelActive]}>
                  {item.label}
                </Text>
                <Text style={styles.optionDesc}>{item.desc}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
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
    color: '#F8FAFC',
    letterSpacing: 0.3,
  },
  profileCard: {
    backgroundColor: '#1E293B',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#334155',
    padding: 14,
    marginBottom: 16,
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
    backgroundColor: '#F59E0B20',
    borderWidth: 1,
    borderColor: '#F59E0B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  businessTitle: {
    color: '#F8FAFC',
    fontSize: 14,
    fontWeight: '800',
  },
  aliasSubtitle: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 2,
  },
  phoneText: {
    color: '#64748B',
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
    backgroundColor: '#064E3B40',
    borderColor: '#059669',
  },
  statusPending: {
    backgroundColor: '#78350F40',
    borderColor: '#D97706',
  },
  kycStatusText: {
    fontSize: 9,
    fontWeight: '800',
  },
  kycActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#0F172A',
    borderRadius: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: '#283548',
  },
  btnLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  kycActionText: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '600',
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: '700',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
    marginLeft: 4,
  },
  groupCard: {
    backgroundColor: '#1E293B',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#334155',
    overflow: 'hidden',
    marginBottom: 16,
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
    color: '#F8FAFC',
    fontSize: 13,
    fontWeight: '700',
  },
  menuDesc: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 2,
    lineHeight: 15,
  },
  divider: {
    height: 1,
    backgroundColor: '#283548',
    marginLeft: 60,
  },
  transitionCard: {
    backgroundColor: '#1E293B',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#334155',
    padding: 14,
    marginBottom: 16,
  },
  transitionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  transitionTitle: {
    color: '#F8FAFC',
    fontSize: 13,
    fontWeight: '700',
  },
  transitionSubtitle: {
    color: '#94A3B8',
    fontSize: 11,
    marginBottom: 12,
    lineHeight: 15,
  },
  transitionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  transitionOption: {
    flex: 1,
    minWidth: '47%',
    backgroundColor: '#0F172A',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#283548',
    padding: 10,
  },
  transitionOptionActive: {
    borderColor: '#F59E0B',
    backgroundColor: '#78350F25',
  },
  optionTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  optionLabel: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '700',
  },
  optionLabelActive: {
    color: '#F59E0B',
  },
  optionDesc: {
    color: '#64748B',
    fontSize: 10,
    marginTop: 2,
  },
});
