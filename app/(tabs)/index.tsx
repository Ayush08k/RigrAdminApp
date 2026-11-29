import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Modal, 
  TextInput,
  Alert 
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppStore, showAppAlert } from '@/src/store';
import { Equipment, EquipmentStatus, EquipmentCategory } from '@/src/types';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { CustomConfirmModal } from '@/src/components/CustomConfirmModal';

export default function EquipmentScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { 
    equipmentList, 
    updateEquipmentStatus, 
    createServiceRequest, 
    addEquipment,
    maintenanceRecords,
    addMaintenanceRecord
  } = useAppStore();

  // Status counters
  const total = equipmentList.length;
  const available = equipmentList.filter(e => e.status === 'available').length;
  const onSite = equipmentList.filter(e => e.status === 'on_site').length;
  const maintenance = equipmentList.filter(e => e.status === 'under_maintenance').length;
  const parked = equipmentList.filter(e => e.status === 'parked').length;

  // Modals state
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);
  const [statusModalVisible, setStatusModalVisible] = useState(false);
  const [serviceModalVisible, setServiceModalVisible] = useState(false);
  const [logbookModalVisible, setLogbookModalVisible] = useState(false);
  const [serviceType, setServiceType] = useState<'technician' | 'operator'>('technician');
  const [serviceUrgency, setServiceUrgency] = useState<'immediate_breakdown' | 'within_24h' | 'scheduled'>('immediate_breakdown');
  const [serviceDesc, setServiceDesc] = useState('');
  const [serviceCity, setServiceCity] = useState('');

  // Add Machine Modal State
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<EquipmentCategory>('excavator');
  const [newMake, setNewMake] = useState('');
  const [newModel, setNewModel] = useState('');
  const [newYear, setNewYear] = useState('2023');
  const [newReg, setNewReg] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newDailyRate, setNewDailyRate] = useState('12000');
  const [newMonthlyRate, setNewMonthlyRate] = useState('280000');

  // Custom Confirmation Dialog State
  const [confirmConfig, setConfirmConfig] = useState<{
    visible: boolean;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    type?: 'warning' | 'info' | 'success' | 'danger';
    showCancel?: boolean;
    onConfirm: () => void;
  }>({
    visible: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  const getStatusBadge = (status: EquipmentStatus) => {
    switch (status) {
      case 'available':
        return { label: t('equipment.available'), bg: '#064E3B', text: '#34D399', icon: 'checkmark-circle' };
      case 'on_site':
        return { label: t('equipment.onSite'), bg: '#1E3A8A', text: '#60A5FA', icon: 'business' };
      case 'under_maintenance':
        return { label: t('equipment.underMaintenance'), bg: '#78350F', text: '#FBBF24', icon: 'build' };
      case 'parked':
        return { label: t('equipment.parked'), bg: '#334155', text: '#94A3B8', icon: 'cube' };
      case 'in_transit':
        return { label: t('equipment.inTransit'), bg: '#581C87', text: '#C084FC', icon: 'car' };
    }
  };

  const promptStatusChange = (newStatus: EquipmentStatus) => {
    if (!selectedEquipment) return;
    const badge = getStatusBadge(newStatus);
    setConfirmConfig({
      visible: true,
      title: `Update to '${badge.label}'?`,
      message: `Are you sure you want to change the status of ${selectedEquipment.title} to '${badge.label}'? Platform availability will update immediately.`,
      confirmText: 'Confirm Update',
      type: 'warning',
      showCancel: true,
      onConfirm: () => {
        updateEquipmentStatus(selectedEquipment.id, newStatus);
        setConfirmConfig(prev => ({ ...prev, visible: false }));
        setStatusModalVisible(false);
        setSelectedEquipment(null);
      }
    });
  };

  const handleSubmitServiceTicket = () => {
    if (!selectedEquipment || !serviceDesc.trim()) {
      showAppAlert('Required', 'Please enter a description for the service request.', 'warning');
      return;
    }

    createServiceRequest({
      equipmentId: selectedEquipment.id,
      equipmentTitle: selectedEquipment.title,
      requestType: serviceType,
      urgency: serviceUrgency,
      locationAddress: serviceCity || selectedEquipment.locationCity,
      city: serviceCity || selectedEquipment.locationCity,
      description: serviceDesc,
      durationDays: serviceType === 'operator' ? 30 : 1
    });

    setServiceModalVisible(false);
    setServiceDesc('');
    setSelectedEquipment(null);
    showAppAlert(
      t('common.success'), 
      serviceType === 'technician' ? t('serviceRequest.requestSubmitted') : 'Operator request registered! Dispatch team will contact you.',
      'success'
    );
  };

  const handleAddMachine = () => {
    if (!newTitle.trim() || !newMake.trim() || !newModel.trim()) {
      showAppAlert('Required', 'Please fill in Machine Title, Make, and Model.', 'warning');
      return;
    }

    addEquipment({
      title: newTitle,
      category: newCategory,
      make: newMake,
      model: newModel,
      year: parseInt(newYear) || 2023,
      registrationNumber: newReg || 'TEMP-REG-01',
      status: 'available',
      locationCity: newCity || 'Mumbai',
      locationState: 'Maharashtra',
      dailyRate: parseFloat(newDailyRate) || 12000,
      monthlyRate: parseFloat(newMonthlyRate) || 280000,
      currentHours: 120,
      compliance: {
        insuranceExpiryDate: '2027-10-15',
        fitnessExpiryDate: '2027-10-15'
      },
      specifications: {
        operatingWeight: '20 Ton'
      },
      photos: ['https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=600&q=80']
    });

    setAddModalVisible(false);
    setNewTitle('');
    setNewMake('');
    setNewModel('');
    setNewReg('');
    showAppAlert(t('common.success'), t('equipment.addSuccess'), 'success');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Top Header & Metrics Dashboard */}
      <View style={styles.metricsRow}>
        <View style={styles.metricCard}>
          <Text style={styles.metricNumber}>{total}</Text>
          <Text style={styles.metricLabel}>{t('equipment.totalMachines')}</Text>
        </View>
        <View style={[styles.metricCard, { borderColor: '#059669' }]}>
          <Text style={[styles.metricNumber, { color: '#34D399' }]}>{available}</Text>
          <Text style={styles.metricLabel}>{t('equipment.available')}</Text>
        </View>
        <View style={[styles.metricCard, { borderColor: '#2563EB' }]}>
          <Text style={[styles.metricNumber, { color: '#60A5FA' }]}>{onSite}</Text>
          <Text style={styles.metricLabel}>{t('equipment.onSite')}</Text>
        </View>
        <View style={[styles.metricCard, { borderColor: '#D97706' }]}>
          <Text style={[styles.metricNumber, { color: '#FBBF24' }]}>{maintenance}</Text>
          <Text style={styles.metricLabel}>{t('equipment.underMaintenance')}</Text>
        </View>
      </View>

      {/* Action Bar */}
      <View style={styles.actionBar}>
        <Text style={styles.sectionTitle}>{t('equipment.title')}</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => setAddModalVisible(true)}
          activeOpacity={0.8}
        >
          <Ionicons name="add-circle" size={18} color="#0F172A" />
          <Text style={styles.addButtonText}>{t('equipment.addMachine')}</Text>
        </TouchableOpacity>
      </View>

      {/* Equipment Machine Cards */}
      {equipmentList.length === 0 ? (
        <View style={styles.emptyCard}>
          <Ionicons name="construct-outline" size={48} color="#64748B" />
          <Text style={styles.emptyText}>{t('equipment.noMachines')}</Text>
        </View>
      ) : (
        equipmentList.map(eq => {
          const badge = getStatusBadge(eq.status);
          return (
            <View key={eq.id} style={styles.machineCard}>
              <View style={styles.cardHeader}>
                <View style={styles.machineIconBox}>
                  <Ionicons name="construct" size={22} color="#F59E0B" />
                </View>
                <View style={styles.cardHeaderInfo}>
                  <View style={styles.titleRow}>
                    <Text style={styles.machineTitle} numberOfLines={1}>{eq.title}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: badge.bg }]}>
                      <Ionicons name={badge.icon as any} size={11} color={badge.text} />
                      <Text style={[styles.statusText, { color: badge.text }]}>{badge.label}</Text>
                    </View>
                  </View>
                  <Text style={styles.machineSubtitle}>{eq.make} • {eq.model} ({eq.year})</Text>
                  <Text style={styles.regText}>Reg: {eq.registrationNumber}</Text>
                </View>
              </View>

              <View style={styles.cardBody}>
                <View style={styles.infoRow}>
                  <View style={styles.infoCol}>
                    <Text style={styles.infoLabel}>{t('common.location')}</Text>
                    <Text style={styles.infoVal}>{eq.locationCity}, {eq.locationState}</Text>
                  </View>
                  <View style={styles.infoCol}>
                    <Text style={styles.infoLabel}>{t('equipment.dailyRate')}</Text>
                    <Text style={styles.rateVal}>₹{eq.dailyRate.toLocaleString('en-IN')}/day</Text>
                  </View>
                  <View style={styles.infoCol}>
                    <Text style={styles.infoLabel}>{t('equipment.monthlyRate')}</Text>
                    <Text style={styles.rateVal}>₹{(eq.monthlyRate / 100000).toFixed(1)}L/mo</Text>
                  </View>
                </View>

                {/* Machine Reminders & Maintenance Logbook */}
                <View style={styles.remindersRow}>
                  <View style={styles.reminderPill}>
                    <Ionicons name="time-outline" size={11} color="#F59E0B" />
                    <Text style={styles.reminderPillText}>Next Svc: {(eq.currentHours || 2400) + 40}h (40h left)</Text>
                  </View>
                  <View style={styles.reminderPill}>
                    <Ionicons name="document-text-outline" size={11} color="#38BDF8" />
                    <Text style={styles.reminderPillText}>Ins: {eq.compliance?.insuranceExpiryDate || '2026-12-18'}</Text>
                  </View>
                  <TouchableOpacity 
                    style={styles.logbookMiniBtn}
                    onPress={() => {
                      setSelectedEquipment(eq);
                      setLogbookModalVisible(true);
                    }}
                  >
                    <Ionicons name="reader-outline" size={11} color="#F8FAFC" />
                    <Text style={styles.logbookMiniText}>Logbook</Text>
                  </TouchableOpacity>
                </View>

                {/* Machine Action Buttons */}
                <View style={styles.cardActionRow}>
                  <TouchableOpacity 
                    style={styles.cardActionBtn}
                    onPress={() => {
                      setSelectedEquipment(eq);
                      setStatusModalVisible(true);
                    }}
                  >
                    <Ionicons name="swap-horizontal" size={14} color="#94A3B8" />
                    <Text style={styles.cardActionText}>{t('equipment.changeStatus')}</Text>
                  </TouchableOpacity>

                  <TouchableOpacity 
                    style={[styles.cardActionBtn, styles.actionBtnTech]}
                    onPress={() => {
                      setSelectedEquipment(eq);
                      setServiceType('technician');
                      setServiceModalVisible(true);
                    }}
                  >
                    <Ionicons name="build-outline" size={14} color="#F59E0B" />
                    <Text style={[styles.cardActionText, { color: '#F59E0B' }]}>{t('equipment.requestTech')}</Text>
                  </TouchableOpacity>

                  <TouchableOpacity 
                    style={[styles.cardActionBtn, styles.actionBtnOperator]}
                    onPress={() => {
                      setSelectedEquipment(eq);
                      setServiceType('operator');
                      setServiceModalVisible(true);
                    }}
                  >
                    <Ionicons name="person-outline" size={14} color="#38BDF8" />
                    <Text style={[styles.cardActionText, { color: '#38BDF8' }]}>{t('equipment.requestOperator')}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          );
        })
      )}

      {/* MODAL 1: Status Change Modal */}
      <Modal visible={statusModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>{t('equipment.changeStatus')}</Text>
            <Text style={styles.modalSubtitle}>{selectedEquipment?.title}</Text>

            {(['available', 'on_site', 'in_transit', 'under_maintenance', 'parked'] as EquipmentStatus[]).map(st => {
              const b = getStatusBadge(st);
              return (
                <TouchableOpacity 
                  key={st}
                  style={[styles.statusOption, { borderColor: b.text }]}
                  onPress={() => promptStatusChange(st)}
                >
                  <Ionicons name={b.icon as any} size={18} color={b.text} />
                  <Text style={[styles.statusOptionText, { color: b.text }]}>{b.label}</Text>
                </TouchableOpacity>
              );
            })}

            <TouchableOpacity 
              style={styles.modalCancel}
              onPress={() => setStatusModalVisible(false)}
            >
              <Text style={styles.modalCancelText}>{t('common.cancel')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* MODAL 2: Service / Operator Request Modal */}
      <Modal visible={serviceModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>
              {serviceType === 'technician' ? t('serviceRequest.techTitle') : t('serviceRequest.operatorTitle')}
            </Text>
            <Text style={styles.modalSubtitle}>{selectedEquipment?.title}</Text>

            {/* Urgency Selector */}
            <Text style={styles.fieldLabel}>{t('serviceRequest.urgency')}</Text>
            <View style={styles.urgencyRow}>
              {[
                { id: 'immediate_breakdown', label: 'Emergency' },
                { id: 'within_24h', label: '24 Hours' },
                { id: 'scheduled', label: 'Scheduled' }
              ].map(u => (
                <TouchableOpacity 
                  key={u.id}
                  style={[styles.urgencyBtn, serviceUrgency === u.id && styles.urgencyBtnActive]}
                  onPress={() => setServiceUrgency(u.id as any)}
                >
                  <Text style={[styles.urgencyBtnText, serviceUrgency === u.id && styles.urgencyBtnTextActive]}>
                    {u.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Site City / Address */}
            <Text style={styles.fieldLabel}>{t('serviceRequest.siteAddress')}</Text>
            <TextInput 
              style={styles.textInput}
              placeholder="e.g. Pune Highway Site or Yard"
              placeholderTextColor="#64748B"
              value={serviceCity}
              onChangeText={setServiceCity}
            />

            {/* Issue Description */}
            <Text style={styles.fieldLabel}>{t('serviceRequest.issueDesc')}</Text>
            <TextInput 
              style={[styles.textInput, styles.textArea]}
              placeholder={t('serviceRequest.issuePlaceholder')}
              placeholderTextColor="#64748B"
              multiline
              numberOfLines={3}
              value={serviceDesc}
              onChangeText={setServiceDesc}
            />

            <View style={styles.modalBtnRow}>
              <TouchableOpacity 
                style={styles.modalCancelBtn}
                onPress={() => setServiceModalVisible(false)}
              >
                <Text style={styles.modalCancelText}>{t('common.cancel')}</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.modalSubmitBtn}
                onPress={handleSubmitServiceTicket}
              >
                <Text style={styles.modalSubmitText}>{t('serviceRequest.submitRequest')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* MODAL 3: Add Machine Modal */}
      <Modal visible={addModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalScrollCard}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollModalContent}>
              <Text style={styles.modalTitle}>{t('equipment.addMachine')}</Text>

              <Text style={styles.fieldLabel}>Machine Title</Text>
              <TextInput 
                style={styles.textInput}
                placeholder="e.g. Sany 80-Ton Crawler Crane"
                placeholderTextColor="#64748B"
                value={newTitle}
                onChangeText={setNewTitle}
              />

              <View style={styles.formRow}>
                <View style={styles.formCol}>
                  <Text style={styles.fieldLabel}>Make</Text>
                  <TextInput 
                    style={styles.textInput}
                    placeholder="e.g. JCB / Sany"
                    placeholderTextColor="#64748B"
                    value={newMake}
                    onChangeText={setNewMake}
                  />
                </View>
                <View style={styles.formCol}>
                  <Text style={styles.fieldLabel}>Model</Text>
                  <TextInput 
                    style={styles.textInput}
                    placeholder="e.g. 3DX Super"
                    placeholderTextColor="#64748B"
                    value={newModel}
                    onChangeText={setNewModel}
                  />
                </View>
              </View>

              <View style={styles.formRow}>
                <View style={styles.formCol}>
                  <Text style={styles.fieldLabel}>Year</Text>
                  <TextInput 
                    style={styles.textInput}
                    placeholder="2024"
                    placeholderTextColor="#64748B"
                    keyboardType="numeric"
                    value={newYear}
                    onChangeText={setNewYear}
                  />
                </View>
                <View style={styles.formCol}>
                  <Text style={styles.fieldLabel}>Reg / Serial</Text>
                  <TextInput 
                    style={styles.textInput}
                    placeholder="MH-12-AB-1234"
                    placeholderTextColor="#64748B"
                    value={newReg}
                    onChangeText={setNewReg}
                  />
                </View>
              </View>

              <View style={styles.formRow}>
                <View style={styles.formCol}>
                  <Text style={styles.fieldLabel}>Daily Rate (₹)</Text>
                  <TextInput 
                    style={styles.textInput}
                    placeholder="14000"
                    placeholderTextColor="#64748B"
                    keyboardType="numeric"
                    value={newDailyRate}
                    onChangeText={setNewDailyRate}
                  />
                </View>
                <View style={styles.formCol}>
                  <Text style={styles.fieldLabel}>Monthly Rate (₹)</Text>
                  <TextInput 
                    style={styles.textInput}
                    placeholder="300000"
                    placeholderTextColor="#64748B"
                    keyboardType="numeric"
                    value={newMonthlyRate}
                    onChangeText={setNewMonthlyRate}
                  />
                </View>
              </View>

              <View style={styles.modalBtnRow}>
                <TouchableOpacity 
                  style={styles.modalCancelBtn}
                  onPress={() => setAddModalVisible(false)}
                >
                  <Text style={styles.modalCancelText}>{t('common.cancel')}</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.modalSubmitBtn}
                  onPress={handleAddMachine}
                >
                  <Text style={styles.modalSubmitText}>{t('common.save')}</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* MODAL 4: Maintenance Logbook Modal (Feature 7) */}
      <Modal visible={logbookModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Maintenance Records Logbook</Text>
            <Text style={styles.modalSubtitle}>{selectedEquipment?.title}</Text>

            <ScrollView style={{ maxHeight: 280 }}>
              {selectedEquipment && (maintenanceRecords[selectedEquipment.id] || []).length === 0 ? (
                <Text style={styles.emptyText}>No service records logged yet for this machine.</Text>
              ) : (
                selectedEquipment && (maintenanceRecords[selectedEquipment.id] || []).map(r => (
                  <View key={r.id} style={styles.logItem}>
                    <View style={styles.logHeader}>
                      <Text style={styles.logServiceType}>{r.serviceType.replace('_', ' ').toUpperCase()}</Text>
                      <Text style={styles.logCost}>₹{r.cost.toLocaleString('en-IN')}</Text>
                    </View>
                    <Text style={styles.logMeta}>Date: {r.serviceDate} • At {r.operatingHours} Engine Hours</Text>
                    <Text style={styles.logVendor}>Vendor: {r.vendorName}</Text>
                    <Text style={styles.logNotes}>{r.notes}</Text>
                  </View>
                ))
              )}
            </ScrollView>

            <TouchableOpacity 
              style={[styles.modalSubmitBtn, { marginTop: 14 }]}
              onPress={() => {
                if (selectedEquipment) {
                  addMaintenanceRecord({
                    equipmentId: selectedEquipment.id,
                    serviceDate: new Date().toISOString().split('T')[0],
                    serviceType: 'routine_250h',
                    operatingHours: (selectedEquipment.currentHours || 2400) + 10,
                    cost: 14500,
                    vendorName: 'RIGR Mobile Service Partner',
                    notes: 'Engine oil and all filter elements replaced. Hydraulic pressure tested.',
                    nextDueHours: (selectedEquipment.currentHours || 2400) + 260
                  });
                  showAppAlert('Service Logged', 'Routine 250h maintenance record saved to machine logbook.', 'success');
                }
              }}
            >
              <Text style={styles.modalSubmitText}>+ Log Today's Service (₹14,500)</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.modalCancel}
              onPress={() => setLogbookModalVisible(false)}
            >
              <Text style={styles.modalCancelText}>{t('common.cancel')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Global Dark-Themed Confirmation & Alert Dialog */}
      <CustomConfirmModal 
        visible={confirmConfig.visible}
        title={confirmConfig.title}
        message={confirmConfig.message}
        confirmText={confirmConfig.confirmText}
        cancelText={confirmConfig.cancelText}
        type={confirmConfig.type}
        showCancel={confirmConfig.showCancel}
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
  metricsRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 10,
  },
  metricCard: {
    flex: 1,
    backgroundColor: '#1E293B',
    borderRadius: 8,
    paddingVertical: 6,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  metricNumber: {
    fontSize: 16,
    fontWeight: '800',
    color: '#F8FAFC',
  },
  metricLabel: {
    fontSize: 9,
    color: '#94A3B8',
    marginTop: 1,
    fontWeight: '600',
  },
  actionBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#F8FAFC',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F59E0B',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#0F172A',
    fontWeight: '700',
    fontSize: 13,
  },
  emptyCard: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E293B50',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  emptyText: {
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 12,
    fontSize: 14,
  },
  machineCard: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 16,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    padding: 12,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#283548',
  },
  machineIconBox: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#F59E0B18',
    borderWidth: 1,
    borderColor: '#F59E0B40',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardHeaderInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  machineTitle: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '700',
    flex: 1,
  },
  machineSubtitle: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },
  regText: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
  },
  cardBody: {
    padding: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  infoCol: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 10,
    color: '#64748B',
    textTransform: 'uppercase',
  },
  infoVal: {
    fontSize: 12,
    color: '#CBD5E1',
    fontWeight: '600',
    marginTop: 2,
  },
  rateVal: {
    fontSize: 12,
    color: '#F59E0B',
    fontWeight: '700',
    marginTop: 2,
  },
  remindersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
    flexWrap: 'wrap',
  },
  reminderPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#0F172A',
    borderColor: '#334155',
    borderWidth: 1,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  reminderPillText: {
    color: '#CBD5E1',
    fontSize: 10,
    fontWeight: '600',
  },
  logbookMiniBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#334155',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
    marginLeft: 'auto',
  },
  logbookMiniText: {
    color: '#F8FAFC',
    fontSize: 10,
    fontWeight: '700',
  },
  logItem: {
    backgroundColor: '#0F172A',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#283548',
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  logServiceType: {
    color: '#F59E0B',
    fontSize: 11,
    fontWeight: '700',
  },
  logCost: {
    color: '#34D399',
    fontSize: 12,
    fontWeight: '800',
  },
  logMeta: {
    color: '#94A3B8',
    fontSize: 10,
  },
  logVendor: {
    color: '#64748B',
    fontSize: 10,
    marginTop: 2,
  },
  logNotes: {
    color: '#CBD5E1',
    fontSize: 11,
    marginTop: 4,
    fontStyle: 'italic',
  },
  cardActionRow: {
    flexDirection: 'row',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: '#283548',
    paddingTop: 10,
  },
  cardActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 7,
    borderRadius: 6,
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: '#334155',
  },
  actionBtnTech: {
    borderColor: '#78350F',
    backgroundColor: '#78350F20',
  },
  actionBtnOperator: {
    borderColor: '#0369A1',
    backgroundColor: '#0369A120',
  },
  cardActionText: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '600',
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
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#334155',
    alignSelf: 'center',
  },
  modalScrollCard: {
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
  scrollModalContent: {
    paddingBottom: 6,
  },
  modalTitle: {
    color: '#F8FAFC',
    fontSize: 17,
    fontWeight: '800',
    textAlign: 'center',
  },
  modalSubtitle: {
    color: '#94A3B8',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 16,
  },
  statusOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    backgroundColor: '#0F172A',
    marginBottom: 10,
  },
  statusOptionText: {
    fontSize: 14,
    fontWeight: '700',
  },
  modalCancel: {
    padding: 12,
    alignItems: 'center',
    marginTop: 6,
  },
  modalCancelText: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '600',
  },
  fieldLabel: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 4,
  },
  urgencyRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  urgencyBtn: {
    flex: 1,
    paddingVertical: 7,
    alignItems: 'center',
    borderRadius: 6,
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: '#334155',
  },
  urgencyBtnActive: {
    borderColor: '#F59E0B',
    backgroundColor: '#F59E0B20',
  },
  urgencyBtnText: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '600',
  },
  urgencyBtnTextActive: {
    color: '#F59E0B',
    fontWeight: '700',
  },
  textInput: {
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 8,
    color: '#F8FAFC',
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 13,
  },
  textArea: {
    minHeight: 70,
    textAlignVertical: 'top',
  },
  modalBtnRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  modalCancelBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#334155',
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
  },
  formRow: {
    flexDirection: 'row',
    gap: 10,
  },
  formCol: {
    flex: 1,
  }
});
