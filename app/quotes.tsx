import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  TextInput, 
  Modal, 
  Alert 
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppStore, showAppAlert } from '@/src/store';
import { ClientRequirement } from '@/src/types';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function QuotesScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { 
    openRequirements, 
    quotes, 
    submitQuote, 
    orderRoiList, 
    equipmentList 
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<'requirements' | 'quotes' | 'roi'>('requirements');
  const [selectedReq, setSelectedReq] = useState<ClientRequirement | null>(null);
  const [quoteModalVisible, setQuoteModalVisible] = useState(false);

  // Quote form state
  const [selectedEqId, setSelectedEqId] = useState(equipmentList[0]?.id || '');
  const [bidRate, setBidRate] = useState('320000');
  const [leadDays, setLeadDays] = useState('3');
  const [includeOperator, setIncludeOperator] = useState(false);
  const [quoteNotes, setQuoteNotes] = useState('');

  const handleOpenQuoteModal = (req: ClientRequirement) => {
    setSelectedReq(req);
    setBidRate(req.budgetMonthly.toString());
    setQuoteModalVisible(true);
  };

  const handleConfirmQuote = () => {
    if (!selectedReq) return;
    const eq = equipmentList.find(e => e.id === selectedEqId) || equipmentList[0];

    submitQuote({
      requirementId: selectedReq.id,
      equipmentId: eq.id,
      equipmentTitle: eq.title,
      clientName: selectedReq.clientName,
      monthlyBidRate: parseFloat(bidRate) || selectedReq.budgetMonthly,
      mobilizationDays: parseInt(leadDays) || 3,
      operatorIncluded: includeOperator,
      notes: quoteNotes
    });

    setQuoteModalVisible(false);
    setQuoteNotes('');
    showAppAlert(
      t('common.success'), 
      `Quote submitted against '${selectedReq.clientName}'! You will receive updates as the client evaluates tenders.`,
      'success'
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>{t('services.quotesTitle')}</Text>
          <Text style={styles.subtitle}>Submit bids against verified client tenders & analyze order ROI</Text>
        </View>
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <Ionicons name="close-circle" size={24} color="#64748B" />
        </TouchableOpacity>
      </View>

      {/* Sub Tabs */}
      <View style={styles.tabBar}>
        {[
          { id: 'requirements', label: t('services.openRequirements'), icon: 'briefcase' },
          { id: 'quotes', label: t('services.quoteHistory'), icon: 'document-text' },
          { id: 'roi', label: t('services.orderRoi'), icon: 'trending-up' }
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

      {/* SECTION 1: OPEN REQUIREMENTS (Feature 4) */}
      {activeTab === 'requirements' && (
        <View style={styles.sectionCol}>
          <Text style={styles.sectionHeading}>Active Construction & Infrastructure Tenders</Text>
          {openRequirements.map(req => (
            <View key={req.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>{req.clientName}</Text>
                  <Text style={styles.cardLocation}>{req.city}, {req.state}</Text>
                </View>
                <View style={styles.budgetPill}>
                  <Text style={styles.budgetPillText}>₹{(req.budgetMonthly / 100000).toFixed(1)}L/mo Budget</Text>
                </View>
              </View>

              <Text style={styles.cardDesc}>{req.description}</Text>

              <View style={styles.metaRow}>
                <View style={styles.metaItem}>
                  <Ionicons name="calendar-outline" size={13} color="#64748B" />
                  <Text style={styles.metaText}>{req.durationMonths} Months Duration</Text>
                </View>
                <View style={styles.metaItem}>
                  <Ionicons name="people-outline" size={13} color="#64748B" />
                  <Text style={styles.metaText}>{req.quotesCount} Quotes Received</Text>
                </View>
              </View>

              <TouchableOpacity 
                style={styles.quoteCtaBtn}
                onPress={() => handleOpenQuoteModal(req)}
                activeOpacity={0.8}
              >
                <Ionicons name="paper-plane" size={14} color="#FFFFFF" />
                <Text style={styles.quoteCtaText}>{t('services.submitQuote')}</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      {/* SECTION 2: QUOTE HISTORY */}
      {activeTab === 'quotes' && (
        <View style={styles.sectionCol}>
          <Text style={styles.sectionHeading}>{t('services.quoteHistory')}</Text>
          {quotes.length === 0 ? (
            <Text style={styles.emptyText}>No quotes submitted yet.</Text>
          ) : (
            quotes.map(q => (
              <View key={q.id} style={styles.card}>
                <View style={styles.cardHeader}>
                  <View>
                    <Text style={styles.cardTitle}>{q.clientName}</Text>
                    <Text style={styles.cardSubtitle}>Bid on {q.equipmentTitle}</Text>
                  </View>
                  <View style={[
                    styles.quoteStatusPill,
                    q.status === 'shortlisted' ? styles.statusShortlisted : styles.statusSubmitted
                  ]}>
                    <Text style={[
                      styles.quoteStatusText,
                      { color: q.status === 'shortlisted' ? '#059669' : '#D97706' }
                    ]}>
                      {q.status.toUpperCase()}
                    </Text>
                  </View>
                </View>

                <View style={styles.quoteDetailsRow}>
                  <View style={styles.quoteCol}>
                    <Text style={styles.quoteLabel}>BID RATE</Text>
                    <Text style={styles.quoteVal}>₹{(q.monthlyBidRate).toLocaleString('en-IN')}/mo</Text>
                  </View>
                  <View style={styles.quoteCol}>
                    <Text style={styles.quoteLabel}>LEAD TIME</Text>
                    <Text style={styles.quoteVal}>{q.mobilizationDays} Days</Text>
                  </View>
                  <View style={styles.quoteCol}>
                    <Text style={styles.quoteLabel}>OPERATOR</Text>
                    <Text style={styles.quoteVal}>{q.operatorIncluded ? 'Included' : 'Dry Only'}</Text>
                  </View>
                </View>

                {q.notes ? <Text style={styles.notesText}>Note: {q.notes}</Text> : null}
              </View>
            ))
          )}
        </View>
      )}

      {/* SECTION 3: ORDER ROI ANALYTICS (Feature 6) */}
      {activeTab === 'roi' && (
        <View style={styles.sectionCol}>
          <Text style={styles.sectionHeading}>Financial Return on Investment (ROI) Breakdown</Text>
          {orderRoiList.map(roi => (
            <View key={roi.orderId} style={styles.card}>
              <View style={styles.cardHeader}>
                <View>
                  <Text style={styles.cardTitle}>{roi.equipmentTitle}</Text>
                  <Text style={styles.cardSubtitle}>Order #{roi.orderCode}</Text>
                </View>
                <View style={styles.roiPercentBadge}>
                  <Text style={styles.roiPercentText}>ROI: {roi.roiPercentage}%</Text>
                </View>
              </View>

              {/* Financial Ledger Breakdown */}
              <View style={styles.ledgerBox}>
                <View style={styles.ledgerRow}>
                  <Text style={styles.ledgerLabel}>{t('services.grossRevenue')}:</Text>
                  <Text style={[styles.ledgerVal, { color: '#34D399' }]}>+ ₹{roi.grossRevenue.toLocaleString('en-IN')}</Text>
                </View>
                <View style={styles.ledgerRow}>
                  <Text style={styles.ledgerSubLabel}>• Operator Salary & Allowances:</Text>
                  <Text style={styles.ledgerExpense}>- ₹{roi.operatorSalary.toLocaleString('en-IN')}</Text>
                </View>
                <View style={styles.ledgerRow}>
                  <Text style={styles.ledgerSubLabel}>• Routine & Breakdown Maintenance:</Text>
                  <Text style={styles.ledgerExpense}>- ₹{roi.maintenanceExpense.toLocaleString('en-IN')}</Text>
                </View>
                <View style={styles.ledgerRow}>
                  <Text style={styles.ledgerSubLabel}>• Machine Financing / EMI Cost:</Text>
                  <Text style={styles.ledgerExpense}>- ₹{roi.emiExpense.toLocaleString('en-IN')}</Text>
                </View>
                <View style={styles.ledgerRow}>
                  <Text style={styles.ledgerSubLabel}>• Fuel (if vendor scope):</Text>
                  <Text style={styles.ledgerExpense}>- ₹{roi.fuelCost.toLocaleString('en-IN')}</Text>
                </View>
                <View style={[styles.ledgerRow, styles.netProfitRow]}>
                  <Text style={styles.netProfitLabel}>{t('services.netProfit')}:</Text>
                  <Text style={styles.netProfitVal}>₹{roi.netProfit.toLocaleString('en-IN')}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* SUBMIT QUOTE MODAL */}
      <Modal visible={quoteModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 6 }}>
              <Text style={styles.modalTitle}>{t('services.submitQuote')}</Text>
              <Text style={styles.modalSubtitle}>{selectedReq?.clientName} ({selectedReq?.city})</Text>

              {/* Equipment Selector */}
              <Text style={styles.fieldLabel}>Select Machine from Fleet</Text>
              {equipmentList.map(eq => (
                <TouchableOpacity 
                  key={eq.id}
                  style={[styles.eqChoice, selectedEqId === eq.id && styles.eqChoiceActive]}
                  onPress={() => setSelectedEqId(eq.id)}
                >
                  <Ionicons 
                    name={selectedEqId === eq.id ? "radio-button-on" : "radio-button-off"} 
                    size={15} 
                    color={selectedEqId === eq.id ? "#D97706" : "#64748B"} 
                  />
                  <Text style={[styles.eqChoiceText, selectedEqId === eq.id && styles.eqChoiceTextActive]}>
                    {eq.title} ({eq.registrationNumber})
                  </Text>
                </TouchableOpacity>
              ))}

              <View style={styles.formRow}>
                <View style={styles.formCol}>
                  <Text style={styles.fieldLabel}>Monthly Rate (₹)</Text>
                  <TextInput 
                    style={styles.textInput}
                    keyboardType="numeric"
                    placeholderTextColor="#94A3B8"
                    value={bidRate}
                    onChangeText={setBidRate}
                  />
                </View>
                <View style={styles.formCol}>
                  <Text style={styles.fieldLabel}>Lead Days to Site</Text>
                  <TextInput 
                    style={styles.textInput}
                    keyboardType="numeric"
                    placeholderTextColor="#94A3B8"
                    value={leadDays}
                    onChangeText={setLeadDays}
                  />
                </View>
              </View>

              {/* Operator Included Toggle */}
              <TouchableOpacity 
                style={styles.toggleRow}
                onPress={() => setIncludeOperator(!includeOperator)}
              >
                <Ionicons 
                  name={includeOperator ? "checkbox" : "square-outline"} 
                  size={18} 
                  color={includeOperator ? "#D97706" : "#64748B"} 
                />
                <Text style={styles.toggleText}>Include Certified Machine Operator</Text>
              </TouchableOpacity>

              <Text style={styles.fieldLabel}>Bid Terms / Notes</Text>
              <TextInput 
                style={[styles.textInput, styles.textArea]}
                placeholder="e.g. Rate valid for 180 days; maintenance team stationed nearby."
                placeholderTextColor="#94A3B8"
                multiline
                numberOfLines={3}
                value={quoteNotes}
                onChangeText={setQuoteNotes}
              />

              <View style={styles.modalBtnRow}>
                <TouchableOpacity 
                  style={styles.modalCancelBtn}
                  onPress={() => setQuoteModalVisible(false)}
                >
                  <Text style={styles.modalCancelText}>{t('common.cancel')}</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.modalSubmitBtn}
                  onPress={handleConfirmQuote}
                >
                  <Text style={styles.modalSubmitText}>{t('common.confirm')}</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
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
  card: {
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
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  cardTitle: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '700',
  },
  cardLocation: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 1,
  },
  cardSubtitle: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 1,
  },
  budgetPill: {
    backgroundColor: '#ECFDF5',
    borderColor: '#10B981',
    borderWidth: 1,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  budgetPillText: {
    color: '#059669',
    fontSize: 10,
    fontWeight: '700',
  },
  cardDesc: {
    color: '#475569',
    fontSize: 12,
    lineHeight: 16,
    marginBottom: 10,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 10,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    color: '#64748B',
    fontSize: 11,
  },
  quoteCtaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#D97706',
    paddingVertical: 8,
    borderRadius: 8,
  },
  quoteCtaText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  },
  quoteStatusPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
  },
  statusShortlisted: {
    backgroundColor: '#ECFDF5',
    borderColor: '#10B981',
  },
  statusSubmitted: {
    backgroundColor: '#FFFBEB',
    borderColor: '#FDE68A',
  },
  quoteStatusText: {
    fontSize: 10,
    fontWeight: '800',
  },
  quoteDetailsRow: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 8,
    marginVertical: 6,
  },
  quoteCol: {
    flex: 1,
  },
  quoteLabel: {
    fontSize: 9,
    color: '#64748B',
  },
  quoteVal: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 1,
  },
  notesText: {
    color: '#64748B',
    fontSize: 11,
    fontStyle: 'italic',
    marginTop: 4,
  },
  roiPercentBadge: {
    backgroundColor: '#FEF3C7',
    borderColor: '#FDE68A',
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  roiPercentText: {
    color: '#B45309',
    fontSize: 11,
    fontWeight: '800',
  },
  ledgerBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 10,
    marginTop: 6,
    gap: 4,
  },
  ledgerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ledgerLabel: {
    color: '#1E293B',
    fontSize: 12,
    fontWeight: '700',
  },
  ledgerVal: {
    fontSize: 12,
    fontWeight: '700',
  },
  ledgerSubLabel: {
    color: '#64748B',
    fontSize: 11,
  },
  ledgerExpense: {
    color: '#DC2626',
    fontSize: 11,
    fontWeight: '600',
  },
  netProfitRow: {
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingTop: 6,
    marginTop: 4,
  },
  netProfitLabel: {
    color: '#0F172A',
    fontSize: 12,
    fontWeight: '800',
  },
  netProfitVal: {
    color: '#059669',
    fontSize: 13,
    fontWeight: '900',
  },
  emptyText: {
    color: '#64748B',
    fontSize: 12,
    padding: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  modalContainer: {
    width: '100%',
    maxWidth: 420,
    maxHeight: '86%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  modalTitle: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '800',
    textAlign: 'center',
  },
  modalSubtitle: {
    color: '#64748B',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 2,
    marginBottom: 12,
  },
  fieldLabel: {
    color: '#334155',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 4,
  },
  eqChoice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 8,
    backgroundColor: '#F8FAFC',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 4,
  },
  eqChoiceActive: {
    borderColor: '#D97706',
    backgroundColor: '#FEF3C7',
  },
  eqChoiceText: {
    color: '#475569',
    fontSize: 11,
  },
  eqChoiceTextActive: {
    color: '#B45309',
    fontWeight: '700',
  },
  formRow: {
    flexDirection: 'row',
    gap: 8,
  },
  formCol: {
    flex: 1,
  },
  textInput: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 6,
    color: '#0F172A',
    paddingHorizontal: 10,
    paddingVertical: 7,
    fontSize: 12,
  },
  textArea: {
    minHeight: 60,
    textAlignVertical: 'top',
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginVertical: 8,
  },
  toggleText: {
    color: '#334155',
    fontSize: 11,
    fontWeight: '600',
  },
  modalBtnRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  modalCancelBtn: {
    flex: 1,
    paddingVertical: 9,
    alignItems: 'center',
    borderRadius: 6,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  modalCancelText: {
    color: '#475569',
    fontWeight: '600',
    fontSize: 12,
  },
  modalSubmitBtn: {
    flex: 1,
    paddingVertical: 9,
    alignItems: 'center',
    borderRadius: 6,
    backgroundColor: '#D97706',
  },
  modalSubmitText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  }
});
