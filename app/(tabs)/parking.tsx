import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Modal, 
  Alert 
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppStore, showAppAlert } from '@/src/store';
import { Ionicons } from '@expo/vector-icons';
import { CustomConfirmModal } from '@/src/components/CustomConfirmModal';

const STAGING_YARDS = [
  {
    id: 'yard-1',
    name: 'RIGR Central Machinery Hub - Manesar Depot',
    city: 'Manesar, Haryana',
    capacity: '80 Slots (34 Available)',
    security: '24/7 Guarded, CCTV, Armed Gate',
    ratePerDay: 350
  },
  {
    id: 'yard-2',
    name: 'Panvel Heavy Equipment Terminal',
    city: 'Navi Mumbai, Maharashtra',
    capacity: '120 Slots (18 Available)',
    security: 'CCTV Surveillance, Mobile Crane On-Site',
    ratePerDay: 400
  },
  {
    id: 'yard-3',
    name: 'Chakan Industrial Logistics Yard',
    city: 'Pune, Maharashtra',
    capacity: '60 Slots (22 Available)',
    security: 'Perimeter Fence, Hydraulic Service Bay',
    ratePerDay: 300
  },
  {
    id: 'yard-4',
    name: 'Nelamangala Heavy Equipment Hub',
    city: 'Bangalore, Karnataka',
    capacity: '90 Slots (41 Available)',
    security: '24/7 CCTV, High-Capacity Low-Bed Trailer Ramp',
    ratePerDay: 380
  },
  {
    id: 'yard-5',
    name: 'Sanand GIDC Machinery Staging Depot',
    city: 'Ahmedabad, Gujarat',
    capacity: '75 Slots (29 Available)',
    security: 'Armed Perimeter Security, High-Pressure Wash Bay',
    ratePerDay: 320
  }
];

export default function ParkingScreen() {
  const { t } = useTranslation();
  const { 
    parkingRecords, 
    equipmentList, 
    checkInToParking, 
    checkOutFromParking 
  } = useAppStore();

  const [checkInModalVisible, setCheckInModalVisible] = useState(false);
  const [selectedEqId, setSelectedEqId] = useState<string>('');
  const [selectedYard, setSelectedYard] = useState(STAGING_YARDS[0]);
  const [confirmConfig, setConfirmConfig] = useState<{
    visible: boolean;
    title: string;
    message: string;
    confirmText?: string;
    type?: 'warning' | 'info' | 'success' | 'danger';
    onConfirm: () => void;
  }>({
    visible: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  const availableMachines = equipmentList.filter(e => e.status !== 'parked');

  const handleConfirmCheckIn = () => {
    if (!selectedEqId) {
      showAppAlert('Selection Required', 'Please select an equipment to park.', 'warning');
      return;
    }

    const slotNum = `Slot-${String.fromCharCode(65 + Math.floor(Math.random() * 6))}-${Math.floor(Math.random() * 30 + 1)}`;
    checkInToParking(selectedEqId, selectedYard.name, selectedYard.city, slotNum);
    setCheckInModalVisible(false);
    setSelectedEqId('');
    showAppAlert(t('common.success'), `Machine parked at ${selectedYard.name} (${slotNum})`, 'success');
  };

  const handleRequestGatePass = (recordId: string, title: string) => {
    setConfirmConfig({
      visible: true,
      title: 'Issue Departure Gate Pass?',
      message: `Confirm checking out ${title} from depot? A digital departure pass will be sent to the yard security desk for trailer dispatch.`,
      confirmText: 'Issue Gate Pass',
      type: 'warning',
      onConfirm: () => {
        checkOutFromParking(recordId);
        setConfirmConfig(prev => ({ ...prev, visible: false }));
      }
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.sectionTitle}>{t('parking.title')}</Text>
          <Text style={styles.sectionSubtitle}>{t('parking.subtitle')}</Text>
        </View>

        <TouchableOpacity 
          style={styles.parkBtn}
          onPress={() => setCheckInModalVisible(true)}
          activeOpacity={0.8}
        >
          <Ionicons name="cube" size={16} color="#0F172A" />
          <Text style={styles.parkBtnText}>{t('parking.checkInNew')}</Text>
        </TouchableOpacity>
      </View>

      {/* Section 1: Active Parked Machinery */}
      <Text style={styles.subHeading}>{t('parking.parkedMachines')}</Text>
      {parkingRecords.filter(r => r.status === 'parked_active').length === 0 ? (
        <View style={styles.emptyCard}>
          <Ionicons name="cube-outline" size={40} color="#64748B" />
          <Text style={styles.emptyText}>No machines parked in staging yards currently.</Text>
        </View>
      ) : (
        parkingRecords.filter(r => r.status === 'parked_active').map(record => (
          <View key={record.id} style={styles.parkCard}>
            <View style={styles.parkHeader}>
              <View>
                <Text style={styles.parkTitle}>{record.equipmentTitle}</Text>
                <Text style={styles.slotBadge}>{record.slotNumber}</Text>
              </View>
              <View style={styles.activePill}>
                <Text style={styles.activePillText}>PARKED & SECURED</Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <Ionicons name="location" size={14} color="#94A3B8" />
              <Text style={styles.infoText}>{record.yardName}</Text>
            </View>

            <View style={styles.infoRow}>
              <Ionicons name="call" size={14} color="#94A3B8" />
              <Text style={styles.infoText}>{record.securityContact}</Text>
            </View>

            <View style={styles.infoRow}>
              <Ionicons name="cash" size={14} color="#F59E0B" />
              <Text style={[styles.infoText, { color: '#F59E0B', fontWeight: '700' }]}>
                ₹{record.dailyCharge}/day holding fee
              </Text>
            </View>

            <TouchableOpacity 
              style={styles.checkoutBtn}
              onPress={() => handleRequestGatePass(record.id, record.equipmentTitle)}
            >
              <Ionicons name="exit-outline" size={16} color="#CBD5E1" />
              <Text style={styles.checkoutText}>{t('parking.checkout')}</Text>
            </TouchableOpacity>
          </View>
        ))
      )}

      {/* Section 2: Authorized Staging Depots */}
      <Text style={[styles.subHeading, { marginTop: 24 }]}>{t('parking.stagingDepot')}</Text>
      {STAGING_YARDS.map(yard => (
        <View key={yard.id} style={styles.yardCard}>
          <View style={styles.yardHeader}>
            <Text style={styles.yardName}>{yard.name}</Text>
            <Text style={styles.yardRate}>₹{yard.ratePerDay}/day</Text>
          </View>
          <Text style={styles.yardCity}>{yard.city}</Text>

          <View style={styles.yardMetaRow}>
            <View style={styles.metaCol}>
              <Text style={styles.metaLabel}>Capacity</Text>
              <Text style={styles.metaVal}>{yard.capacity}</Text>
            </View>
            <View style={styles.metaCol}>
              <Text style={styles.metaLabel}>Security</Text>
              <Text style={styles.metaVal}>{yard.security}</Text>
            </View>
          </View>
        </View>
      ))}

      {/* CHECK-IN MODAL */}
      <Modal visible={checkInModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 6 }}>
              <Text style={styles.modalTitle}>{t('parking.checkInNew')}</Text>
              <Text style={styles.modalSubtitle}>Stage your idle equipment safely between contracts</Text>

              {/* Select Equipment */}
              <Text style={styles.fieldLabel}>Select Equipment to Park</Text>
              {availableMachines.length === 0 ? (
                <Text style={styles.noEqWarning}>All your equipment is currently listed as Parked or in use.</Text>
              ) : (
                availableMachines.map(eq => (
                  <TouchableOpacity 
                    key={eq.id}
                    style={[styles.eqChoice, selectedEqId === eq.id && styles.eqChoiceActive]}
                    onPress={() => setSelectedEqId(eq.id)}
                  >
                    <Ionicons 
                      name={selectedEqId === eq.id ? "radio-button-on" : "radio-button-off"} 
                      size={16} 
                      color={selectedEqId === eq.id ? "#F59E0B" : "#64748B"} 
                    />
                    <Text style={[styles.eqChoiceText, selectedEqId === eq.id && styles.eqChoiceTextActive]}>
                      {eq.title} ({eq.registrationNumber})
                    </Text>
                  </TouchableOpacity>
                ))
              )}

              {/* Select Staging Yard */}
              <Text style={[styles.fieldLabel, { marginTop: 14 }]}>Select Staging Yard</Text>
              {STAGING_YARDS.map(y => (
                <TouchableOpacity 
                  key={y.id}
                  style={[styles.yardChoice, selectedYard.id === y.id && styles.yardChoiceActive]}
                  onPress={() => setSelectedYard(y)}
                >
                  <Ionicons 
                    name={selectedYard.id === y.id ? "checkmark-circle" : "ellipse-outline"} 
                    size={16} 
                    color={selectedYard.id === y.id ? "#38BDF8" : "#64748B"} 
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.yardChoiceName, selectedYard.id === y.id && { color: '#F8FAFC' }]}>
                      {y.name}
                    </Text>
                    <Text style={styles.yardChoiceCity}>{y.city} • ₹{y.ratePerDay}/day</Text>
                  </View>
                </TouchableOpacity>
              ))}

              <View style={styles.modalBtnRow}>
                <TouchableOpacity 
                  style={styles.modalCancelBtn}
                  onPress={() => setCheckInModalVisible(false)}
                >
                  <Text style={styles.modalCancelText}>{t('common.cancel')}</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.modalSubmitBtn}
                  onPress={handleConfirmCheckIn}
                >
                  <Text style={styles.modalSubmitText}>{t('common.confirm')}</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Dark-Themed Confirmation Dialog */}
      <CustomConfirmModal 
        visible={confirmConfig.visible}
        title={confirmConfig.title}
        message={confirmConfig.message}
        confirmText={confirmConfig.confirmText}
        type={confirmConfig.type}
        onConfirm={confirmConfig.onConfirm}
        onCancel={() => setConfirmConfig(prev => ({ ...prev, visible: false }))}
      />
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
    paddingBottom: 30,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#F8FAFC',
  },
  sectionSubtitle: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 1,
  },
  parkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F59E0B',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
  },
  parkBtnText: {
    color: '#0F172A',
    fontWeight: '700',
    fontSize: 11,
  },
  subHeading: {
    fontSize: 14,
    fontWeight: '700',
    color: '#CBD5E1',
    marginBottom: 10,
  },
  emptyCard: {
    padding: 30,
    alignItems: 'center',
    backgroundColor: '#1E293B40',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  emptyText: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 8,
  },
  parkCard: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
    padding: 14,
    marginBottom: 14,
  },
  parkHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  parkTitle: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '700',
  },
  slotBadge: {
    color: '#38BDF8',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 2,
  },
  activePill: {
    backgroundColor: '#064E3B40',
    borderColor: '#059669',
    borderWidth: 1,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  activePillText: {
    color: '#34D399',
    fontSize: 9,
    fontWeight: '800',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  infoText: {
    color: '#CBD5E1',
    fontSize: 12,
    flex: 1,
  },
  checkoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#0F172A',
    borderColor: '#334155',
    borderWidth: 1,
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 10,
  },
  checkoutText: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '600',
  },
  yardCard: {
    backgroundColor: '#1E293B',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#283548',
    padding: 12,
    marginBottom: 10,
  },
  yardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  yardName: {
    color: '#F8FAFC',
    fontSize: 13,
    fontWeight: '700',
    flex: 1,
  },
  yardRate: {
    color: '#F59E0B',
    fontSize: 12,
    fontWeight: '800',
  },
  yardCity: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 2,
    marginBottom: 8,
  },
  yardMetaRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#283548',
    paddingTop: 8,
  },
  metaCol: {
    flex: 1,
  },
  metaLabel: {
    color: '#64748B',
    fontSize: 9,
    textTransform: 'uppercase',
  },
  metaVal: {
    color: '#CBD5E1',
    fontSize: 11,
    marginTop: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(5, 8, 15, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  modalContainer: {
    width: '100%',
    maxWidth: 420,
    maxHeight: '86%',
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#334155',
    alignSelf: 'center',
  },
  modalTitle: {
    color: '#F8FAFC',
    fontSize: 17,
    fontWeight: '800',
    textAlign: 'center',
  },
  modalSubtitle: {
    color: '#94A3B8',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 3,
    marginBottom: 14,
  },
  fieldLabel: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 6,
  },
  noEqWarning: {
    color: '#FBBF24',
    fontSize: 12,
    fontStyle: 'italic',
  },
  eqChoice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 10,
    backgroundColor: '#0F172A',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 6,
  },
  eqChoiceActive: {
    borderColor: '#F59E0B',
    backgroundColor: '#F59E0B15',
  },
  eqChoiceText: {
    color: '#CBD5E1',
    fontSize: 12,
  },
  eqChoiceTextActive: {
    color: '#F59E0B',
    fontWeight: '700',
  },
  yardChoice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 10,
    backgroundColor: '#0F172A',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 6,
  },
  yardChoiceActive: {
    borderColor: '#38BDF8',
    backgroundColor: '#38BDF815',
  },
  yardChoiceName: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '600',
  },
  yardChoiceCity: {
    color: '#64748B',
    fontSize: 10,
  },
  modalBtnRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  modalCancelBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#334155',
  },
  modalCancelText: {
    color: '#CBD5E1',
    fontWeight: '600',
    fontSize: 13,
  },
  modalSubmitBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#F59E0B',
  },
  modalSubmitText: {
    color: '#0F172A',
    fontWeight: '700',
    fontSize: 13,
  }
});
