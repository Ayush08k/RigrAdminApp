import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Alert 
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppStore, showAppAlert } from '@/src/store';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function ServiceCentresScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { serviceCentres, operatingAlerts, equipmentList } = useAppStore();
  const [activeTab, setActiveTab] = useState<'centres' | 'map' | 'alerts'>('centres');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>{t('services.serviceCentresTitle')}</Text>
          <Text style={styles.subtitle}>Verified workshops, equipment locations on map & regulatory alerts</Text>
        </View>
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <Ionicons name="close-circle" size={24} color="#64748B" />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabBar}>
        {[
          { id: 'centres', label: t('services.serviceCentresTitle'), icon: 'construct' },
          { id: 'map', label: t('services.mapView'), icon: 'map' },
          { id: 'alerts', label: t('services.operatingAlerts'), icon: 'warning' }
        ].map(tb => (
          <TouchableOpacity 
            key={tb.id}
            style={[styles.tabBtn, activeTab === tb.id && styles.tabBtnActive]}
            onPress={() => setActiveTab(tb.id as any)}
          >
            <Ionicons 
              name={tb.icon as any} 
              size={13} 
              color={activeTab === tb.id ? '#D97706' : '#64748B'} 
            />
            <Text style={[styles.tabBtnText, activeTab === tb.id && styles.tabBtnTextActive]}>
              {tb.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* SECTION 1: SERVICE CENTRES DIRECTORY (Feature 11) */}
      {activeTab === 'centres' && (
        <View style={styles.sectionCol}>
          <Text style={styles.sectionHeading}>Verified Heavy Equipment Workbays & Diagnostic Centers</Text>
          {serviceCentres.map(sc => (
            <View key={sc.id} style={styles.centreCard}>
              <View style={styles.centreHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.centreName}>{sc.name}</Text>
                  <Text style={styles.centreAddress}>{sc.address}</Text>
                </View>
                <View style={styles.ratingBadge}>
                  <Ionicons name="star" size={11} color="#D97706" />
                  <Text style={styles.ratingText}>{sc.rating}</Text>
                </View>
              </View>

              {/* Specializations */}
              <View style={styles.tagRow}>
                {sc.specialization.map(spec => (
                  <View key={spec} style={styles.tagPill}>
                    <Text style={styles.tagText}>{spec}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.centreActionRow}>
                <Text style={styles.distanceText}>📍 {sc.distanceKm} km away</Text>
                <TouchableOpacity 
                  style={styles.callBtn}
                  onPress={() => showAppAlert('Service Desk', `Connecting to ${sc.name} at ${sc.phone}`, 'info')}
                >
                  <Ionicons name="call" size={13} color="#FFFFFF" />
                  <Text style={styles.callBtnText}>Call Service Bay</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* SECTION 2: INTERACTIVE MAP REPRESENTATION (Feature 3) */}
      {activeTab === 'map' && (
        <View style={styles.sectionCol}>
          <Text style={styles.sectionHeading}>Fleet, Sites & Service Centre Geo-Locations</Text>
          
          {/* Visual Map Surface */}
          <View style={styles.mapSurface}>
            <View style={styles.mapGridOverlay}>
              <Text style={styles.mapTitle}>RIGR Regional Geo-Map (Western & Northern Corridors)</Text>

              {/* Pinned Machines */}
              <View style={[styles.mapPin, { top: 40, left: 60 }]}>
                <Ionicons name="construct" size={14} color="#FFFFFF" />
                <Text style={styles.pinLabel}>EX200 (Pune)</Text>
              </View>

              <View style={[styles.mapPin, { top: 110, left: 160 }]}>
                <Ionicons name="construct" size={14} color="#FFFFFF" />
                <Text style={styles.pinLabel}>Crane 80T (Panvel)</Text>
              </View>

              {/* Pinned Service Center */}
              <View style={[styles.mapPinService, { top: 60, left: 180 }]}>
                <Ionicons name="build" size={14} color="#FFFFFF" />
                <Text style={styles.pinServiceLabel}>Chakan Service Bay</Text>
              </View>

              {/* Pinned Parking Hub */}
              <View style={[styles.mapPinYard, { top: 130, left: 80 }]}>
                <Ionicons name="cube" size={14} color="#FFFFFF" />
                <Text style={styles.pinYardLabel}>Manesar Depot</Text>
              </View>
            </View>
          </View>

          {/* Map Legend */}
          <View style={styles.legendRow}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#059669' }]} />
              <Text style={styles.legendText}>Active Fleet ({equipmentList.length})</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#D97706' }]} />
              <Text style={styles.legendText}>Service Bay ({serviceCentres.length})</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#475569' }]} />
              <Text style={styles.legendText}>Staging Yards</Text>
            </View>
          </View>
        </View>
      )}

      {/* SECTION 3: LOCAL OPERATING ALERTS (Feature 16) */}
      {activeTab === 'alerts' && (
        <View style={styles.sectionCol}>
          <Text style={styles.sectionHeading}>Regional Restrictions & Regulatory Advisories</Text>
          {operatingAlerts.map(alt => (
            <View key={alt.id} style={styles.alertCard}>
              <View style={styles.alertHeader}>
                <View style={styles.alertLeft}>
                  <Ionicons 
                    name={alt.severity === 'high' ? "warning" : "information-circle"} 
                    size={18} 
                    color={alt.severity === 'high' ? "#EF4444" : "#F59E0B"} 
                  />
                  <Text style={styles.alertTitle}>{alt.title}</Text>
                </View>
                <View style={[
                  styles.severityPill,
                  alt.severity === 'high' ? styles.sevHigh : styles.sevMed
                ]}>
                  <Text style={[
                    styles.severityText,
                    { color: alt.severity === 'high' ? '#EF4444' : '#F59E0B' }
                  ]}>
                    {alt.severity.toUpperCase()}
                  </Text>
                </View>
              </View>

              <Text style={styles.alertRegion}>Region: {alt.region}</Text>
              <Text style={styles.alertMessage}>{alt.message}</Text>
              <Text style={styles.alertValid}>Advisory Active Until: {alt.validUntil}</Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 14,
    paddingBottom: 40,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 1,
  },
  closeBtn: {
    padding: 4,
  },
  tabBar: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 14,
  },
  tabBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 7,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  tabBtnActive: {
    borderColor: '#D97706',
    backgroundColor: '#FEF3C7',
  },
  tabBtnText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748B',
  },
  tabBtnTextActive: {
    color: '#B45309',
    fontWeight: '700',
  },
  sectionCol: {
    gap: 10,
  },
  sectionHeading: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  centreCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  centreHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  centreName: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '700',
  },
  centreAddress: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 2,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#FFFBEB',
    borderColor: '#FDE68A',
    borderWidth: 1,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  ratingText: {
    color: '#B45309',
    fontSize: 11,
    fontWeight: '800',
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginVertical: 8,
  },
  tagPill: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  tagText: {
    color: '#B45309',
    fontSize: 10,
    fontWeight: '700',
  },
  centreActionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 8,
  },
  distanceText: {
    color: '#475569',
    fontSize: 11,
    fontWeight: '600',
  },
  callBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#D97706',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  callBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 11,
  },
  mapSurface: {
    height: 200,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  mapGridOverlay: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 10,
  },
  mapTitle: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  mapPin: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#059669',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 12,
  },
  pinLabel: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
  },
  mapPinService: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#D97706',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 12,
  },
  pinServiceLabel: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
  },
  mapPinYard: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#475569',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 12,
  },
  pinYardLabel: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    color: '#475569',
    fontSize: 10,
    fontWeight: '600',
  },
  alertCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  alertLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  alertTitle: {
    color: '#0F172A',
    fontSize: 13,
    fontWeight: '700',
    flex: 1,
  },
  severityPill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
  },
  sevHigh: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FCA5A5',
  },
  sevMed: {
    backgroundColor: '#FFFBEB',
    borderColor: '#FDE68A',
  },
  severityText: {
    fontSize: 9,
    fontWeight: '800',
  },
  alertRegion: {
    color: '#D97706',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 4,
  },
  alertMessage: {
    color: '#475569',
    fontSize: 12,
    lineHeight: 16,
    marginBottom: 6,
  },
  alertValid: {
    color: '#64748B',
    fontSize: 10,
  }
});
