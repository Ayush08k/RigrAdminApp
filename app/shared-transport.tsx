import React from 'react';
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

export default function SharedTransportScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { sharedTransports } = useAppStore();

  const handleBookSpace = (trailer: typeof sharedTransports[0]) => {
    showAppAlert(
      'Space Booking Requested',
      `Your request to move machinery on ${trailer.sourceCity} ➔ ${trailer.destinationCity} has been forwarded to the carrier. Dispatch team will coordinate loading.`,
      'info'
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>{t('services.sharedTransportTitle')}</Text>
          <Text style={styles.subtitle}>Save up to 40% mobilization cost by sharing returning empty trailers</Text>
        </View>
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <Ionicons name="close-circle" size={24} color="#94A3B8" />
        </TouchableOpacity>
      </View>

      {/* Info Banner */}
      <View style={styles.infoBanner}>
        <Ionicons name="bus-outline" size={20} color="#F59E0B" />
        <View style={{ flex: 1 }}>
          <Text style={styles.infoBannerTitle}>Cut Machine Mobilization Expenses</Text>
          <Text style={styles.infoBannerDesc}>
            Connect with owners moving heavy trailers with spare payload capacity back to home base.
          </Text>
        </View>
      </View>

      <Text style={styles.sectionHeading}>Available Empty Trailer Routes</Text>
      {sharedTransports.map(tr => (
        <View key={tr.id} style={styles.trailerCard}>
          <View style={styles.trailerHeader}>
            <View>
              <Text style={styles.routeText}>{tr.sourceCity} ➔ {tr.destinationCity}</Text>
              <Text style={styles.trailerType}>{tr.trailerType.replace('_', ' ').toUpperCase()} • {tr.availableCapacityTons} Tons Capacity</Text>
            </View>
            <View style={styles.savingBadge}>
              <Text style={styles.savingText}>{tr.estimatedCostSaving}</Text>
            </View>
          </View>

          <Text style={styles.highlightsText}>{tr.routeHighlights}</Text>

          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Ionicons name="calendar-outline" size={13} color="#94A3B8" />
              <Text style={styles.metaText}>Departs: {tr.departureDate}</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="person-circle-outline" size={13} color="#94A3B8" />
              <Text style={styles.metaText}>Carrier: {tr.trailerOwnerAlias}</Text>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.bookBtn}
            onPress={() => handleBookSpace(tr)}
          >
            <Ionicons name="checkmark-circle" size={14} color="#0F172A" />
            <Text style={styles.bookBtnText}>{t('services.findTrailer')}</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F19',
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
    color: '#F8FAFC',
  },
  subtitle: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 1,
  },
  closeBtn: {
    padding: 4,
  },
  infoBanner: {
    flexDirection: 'row',
    gap: 10,
    backgroundColor: '#1E293B',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 14,
  },
  infoBannerTitle: {
    color: '#F8FAFC',
    fontSize: 13,
    fontWeight: '700',
  },
  infoBannerDesc: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 2,
    lineHeight: 15,
  },
  sectionHeading: {
    fontSize: 13,
    fontWeight: '700',
    color: '#CBD5E1',
    marginBottom: 8,
  },
  trailerCard: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
    padding: 12,
    marginBottom: 12,
  },
  trailerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  routeText: {
    color: '#F8FAFC',
    fontSize: 14,
    fontWeight: '800',
  },
  trailerType: {
    color: '#38BDF8',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 1,
  },
  savingBadge: {
    backgroundColor: '#064E3B40',
    borderColor: '#059669',
    borderWidth: 1,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  savingText: {
    color: '#34D399',
    fontSize: 10,
    fontWeight: '800',
  },
  highlightsText: {
    color: '#CBD5E1',
    fontSize: 12,
    lineHeight: 16,
    marginVertical: 6,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    color: '#94A3B8',
    fontSize: 11,
  },
  bookBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#F59E0B',
    paddingVertical: 8,
    borderRadius: 8,
  },
  bookBtnText: {
    color: '#0F172A',
    fontWeight: '700',
    fontSize: 12,
  }
});
