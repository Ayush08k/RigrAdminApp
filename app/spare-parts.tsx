import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  TextInput, 
  Modal, 
  Image, 
  Alert 
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppStore, showAppAlert } from '@/src/store';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function SparePartsScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { 
    sparePartRFQs, 
    createSpareRFQ, 
    unusedSparesList, 
    listUnusedSpare, 
    partsManualRequests, 
    requestPartsManual, 
    user 
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<'unused' | 'rfq' | 'manuals'>('unused');

  // RFQ Modal State
  const [rfqModalVisible, setRfqModalVisible] = useState(false);
  const [rfqPartName, setRfqPartName] = useState('');
  const [rfqMachine, setRfqMachine] = useState('');
  const [rfqQty, setRfqQty] = useState('1');
  const [rfqCity, setRfqCity] = useState('');

  // Sell Spare Modal State
  const [sellModalVisible, setSellModalVisible] = useState(false);
  const [partName, setPartName] = useState('');
  const [partCategory, setPartCategory] = useState<'hydraulic' | 'undercarriage' | 'engine' | 'wear_teeth'>('hydraulic');
  const [price, setPrice] = useState('');
  const [suitableFor, setSuitableFor] = useState('');

  // Manual Request State
  const [manualModalVisible, setManualModalVisible] = useState(false);
  const [manualMake, setManualMake] = useState('');
  const [manualModel, setManualModel] = useState('');
  const [manualYear, setManualYear] = useState('2022');

  const handleCreateRfq = () => {
    if (!rfqPartName.trim() || !rfqMachine.trim()) {
      showAppAlert('Required', 'Please enter part name and machine model.', 'warning');
      return;
    }

    createSpareRFQ({
      ownerId: user?.id || 'usr-rigr-owner-001',
      partName: rfqPartName,
      machineMakeModel: rfqMachine,
      quantity: parseInt(rfqQty) || 1,
      urgency: 'critical_breakdown',
      locationCity: rfqCity || 'Pune'
    });

    setRfqModalVisible(false);
    setRfqPartName('');
    setRfqMachine('');
    showAppAlert(t('common.success'), 'Spare parts RFQ dispatched to verified parts distributors!', 'success');
  };

  const handleListSpare = () => {
    if (!partName.trim() || !price.trim()) {
      showAppAlert('Required', 'Please enter Part Name and Price.', 'warning');
      return;
    }

    listUnusedSpare({
      sellerAlias: user?.aliasName || 'IronCrane42',
      sellerCity: 'Pune',
      partName,
      partCategory,
      condition: 'brand_new',
      price: parseFloat(price) || 5000,
      suitableMachines: suitableFor || 'All 20-Ton Excavators',
      photoUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80'
    });

    setSellModalVisible(false);
    setPartName('');
    setPrice('');
    setSuitableFor('');
    showAppAlert(t('common.success'), 'Spare part listed on the owner marketplace!', 'success');
  };

  const handleRequestManual = () => {
    if (!manualMake.trim() || !manualModel.trim()) {
      showAppAlert('Required', 'Please enter equipment make and model.', 'warning');
      return;
    }

    requestPartsManual(manualMake, manualModel, parseInt(manualYear) || 2022);
    setManualModalVisible(false);
    setManualMake('');
    setManualModel('');
    showAppAlert('Request Received', 'RIGR technical documentation team will locate the workshop parts catalog for you.', 'info');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>{t('services.sparesTitle')}</Text>
          <Text style={styles.subtitle}>Unused inventory marketplace, RFQs & factory parts manuals</Text>
        </View>
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <Ionicons name="close-circle" size={24} color="#64748B" />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabBar}>
        {[
          { id: 'unused', label: t('services.unusedSparesTitle'), icon: 'cart' },
          { id: 'rfq', label: t('services.rfqTitle'), icon: 'send' },
          { id: 'manuals', label: t('services.partsManualTitle'), icon: 'book' }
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

      {/* SECTION 1: UNUSED SPARES */}
      {activeTab === 'unused' && (
        <View style={styles.sectionCol}>
          <View style={styles.actionHeader}>
            <Text style={styles.sectionHeading}>Buy & Sell Surplus Inventory (Owner-to-Owner)</Text>
            <TouchableOpacity 
              style={styles.addBtn}
              onPress={() => setSellModalVisible(true)}
            >
              <Ionicons name="add" size={14} color="#FFFFFF" />
              <Text style={styles.addBtnText}>{t('services.listSpare')}</Text>
            </TouchableOpacity>
          </View>

          {unusedSparesList.map(item => (
            <View key={item.id} style={styles.spareCard}>
              <Image source={{ uri: item.photoUrl }} style={styles.spareThumb} />
              <View style={styles.spareInfo}>
                <Text style={styles.spareName}>{item.partName}</Text>
                <Text style={styles.spareMeta}>Fits: {item.suitableMachines}</Text>
                <Text style={styles.sellerText}>Seller: {item.sellerAlias} • {item.sellerCity}</Text>

                <View style={styles.priceRow}>
                  <Text style={styles.priceVal}>₹{item.price.toLocaleString('en-IN')}</Text>
                  <TouchableOpacity 
                    style={styles.buyBtn}
                    onPress={() => showAppAlert('Contact Seller', 'Platform inquiry sent to seller. Reply will appear in in-app chat.', 'info')}
                  >
                    <Text style={styles.buyBtnText}>Inquire</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* SECTION 2: SPARE PARTS RFQ (Feature 8) */}
      {activeTab === 'rfq' && (
        <View style={styles.sectionCol}>
          <View style={styles.actionHeader}>
            <Text style={styles.sectionHeading}>Broadcast Part Requirements to Vetted Vendors</Text>
            <TouchableOpacity 
              style={styles.addBtn}
              onPress={() => setRfqModalVisible(true)}
            >
              <Ionicons name="send" size={13} color="#FFFFFF" />
              <Text style={styles.addBtnText}>{t('services.postRfq')}</Text>
            </TouchableOpacity>
          </View>

          {sparePartRFQs.map(rfq => (
            <View key={rfq.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View>
                  <Text style={styles.cardTitle}>{rfq.partName}</Text>
                  <Text style={styles.cardSubtitle}>{rfq.machineMakeModel} (Qty: {rfq.quantity})</Text>
                </View>
                <View style={styles.rfqStatusBadge}>
                  <Text style={styles.rfqStatusText}>{rfq.status.toUpperCase()}</Text>
                </View>
              </View>
              <Text style={styles.metaText}>Delivery City: {rfq.locationCity} • Urgency: Critical Breakdown</Text>
            </View>
          ))}
        </View>
      )}

      {/* SECTION 3: PARTS MANUALS */}
      {activeTab === 'manuals' && (
        <View style={styles.sectionCol}>
          <View style={styles.actionHeader}>
            <Text style={styles.sectionHeading}>Technical Manuals & Schematic Catalog</Text>
            <TouchableOpacity 
              style={styles.addBtn}
              onPress={() => setManualModalVisible(true)}
            >
              <Ionicons name="book" size={13} color="#FFFFFF" />
              <Text style={styles.addBtnText}>{t('services.requestManual')}</Text>
            </TouchableOpacity>
          </View>

          {partsManualRequests.map(m => (
            <View key={m.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View>
                  <Text style={styles.cardTitle}>{m.equipmentMake} {m.equipmentModel}</Text>
                  <Text style={styles.cardSubtitle}>Year: {m.year} Parts & Hydraulic Schematic</Text>
                </View>
                <View style={styles.manualBadge}>
                  <Text style={styles.manualBadgeText}>{m.status.toUpperCase()}</Text>
                </View>
              </View>

              {m.downloadUrl ? (
                <TouchableOpacity 
                  style={styles.downloadBtn}
                  onPress={() => showAppAlert('Download Ready', 'Opening PDF technical manual...', 'info')}
                >
                  <Ionicons name="download" size={14} color="#FFFFFF" />
                  <Text style={styles.downloadText}>Download Parts Catalog (PDF)</Text>
                </TouchableOpacity>
              ) : (
                <Text style={styles.metaText}>RIGR technical team is searching manufacturer archives.</Text>
              )}
            </View>
          ))}
        </View>
      )}

      {/* MODAL 1: Send RFQ */}
      <Modal visible={rfqModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 6 }}>
              <Text style={styles.modalTitle}>{t('services.postRfq')}</Text>
              <Text style={styles.modalSubtitle}>Get competitive quotations from heavy machinery parts vendors</Text>

              <Text style={styles.fieldLabel}>Part Name / Description</Text>
              <TextInput 
                style={styles.textInput}
                placeholder="e.g. Slew Motor Brake Valve / Hydraulic Pump Kit"
                placeholderTextColor="#64748B"
                value={rfqPartName}
                onChangeText={setRfqPartName}
              />

              <Text style={styles.fieldLabel}>Machine Make & Model</Text>
              <TextInput 
                style={styles.textInput}
                placeholder="e.g. Tata Hitachi EX 200 LC"
                placeholderTextColor="#64748B"
                value={rfqMachine}
                onChangeText={setRfqMachine}
              />

              <View style={styles.formRow}>
                <View style={styles.formCol}>
                  <Text style={styles.fieldLabel}>Quantity</Text>
                  <TextInput 
                    style={styles.textInput}
                    keyboardType="numeric"
                    value={rfqQty}
                    onChangeText={setRfqQty}
                  />
                </View>
                <View style={styles.formCol}>
                  <Text style={styles.fieldLabel}>Site City</Text>
                  <TextInput 
                    style={styles.textInput}
                    placeholder="Pune"
                    placeholderTextColor="#64748B"
                    value={rfqCity}
                    onChangeText={setRfqCity}
                  />
                </View>
              </View>

              <View style={styles.modalBtnRow}>
                <TouchableOpacity style={styles.modalCancelBtn} onPress={() => setRfqModalVisible(false)}>
                  <Text style={styles.modalCancelText}>{t('common.cancel')}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.modalSubmitBtn} onPress={handleCreateRfq}>
                  <Text style={styles.modalSubmitText}>{t('services.postRfq')}</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* MODAL 2: Sell Spare */}
      <Modal visible={sellModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 6 }}>
              <Text style={styles.modalTitle}>{t('services.listSpare')}</Text>
              <Text style={styles.modalSubtitle}>Monetize surplus components in your yard</Text>

              <Text style={styles.fieldLabel}>Part Title</Text>
              <TextInput 
                style={styles.textInput}
                placeholder="e.g. Komatsu PC210 Undercarriage Rollers (Pair)"
                placeholderTextColor="#64748B"
                value={partName}
                onChangeText={setPartName}
              />

              <View style={styles.formRow}>
                <View style={styles.formCol}>
                  <Text style={styles.fieldLabel}>Price (₹)</Text>
                  <TextInput 
                    style={styles.textInput}
                    placeholder="12000"
                    placeholderTextColor="#64748B"
                    keyboardType="numeric"
                    value={price}
                    onChangeText={setPrice}
                  />
                </View>
                <View style={styles.formCol}>
                  <Text style={styles.fieldLabel}>Category</Text>
                  <TextInput 
                    style={styles.textInput}
                    placeholder="Hydraulic / Engine"
                    placeholderTextColor="#64748B"
                    value={partCategory}
                    onChangeText={t => setPartCategory(t as any)}
                  />
                </View>
              </View>

              <Text style={styles.fieldLabel}>Suitable For</Text>
              <TextInput 
                style={styles.textInput}
                placeholder="e.g. Komatsu PC210, Kobelco SK210"
                placeholderTextColor="#64748B"
                value={suitableFor}
                onChangeText={setSuitableFor}
              />

              <View style={styles.modalBtnRow}>
                <TouchableOpacity style={styles.modalCancelBtn} onPress={() => setSellModalVisible(false)}>
                  <Text style={styles.modalCancelText}>{t('common.cancel')}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.modalSubmitBtn} onPress={handleListSpare}>
                  <Text style={styles.modalSubmitText}>{t('common.save')}</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* MODAL 3: Request Manual */}
      <Modal visible={manualModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 6 }}>
              <Text style={styles.modalTitle}>{t('services.requestManual')}</Text>
              <Text style={styles.modalSubtitle}>We will retrieve the official factory parts catalog</Text>

              <Text style={styles.fieldLabel}>Equipment Make</Text>
              <TextInput 
                style={styles.textInput}
                placeholder="e.g. Sany / Casagrande / Caterpillar"
                placeholderTextColor="#64748B"
                value={manualMake}
                onChangeText={setManualMake}
              />

              <Text style={styles.fieldLabel}>Model Number</Text>
              <TextInput 
                style={styles.textInput}
                placeholder="e.g. SCC800C or 320D"
                placeholderTextColor="#64748B"
                value={manualModel}
                onChangeText={setManualModel}
              />

              <Text style={styles.fieldLabel}>Manufacturing Year</Text>
              <TextInput 
                style={styles.textInput}
                placeholder="2022"
                placeholderTextColor="#64748B"
                keyboardType="numeric"
                value={manualYear}
                onChangeText={setManualYear}
              />

              <View style={styles.modalBtnRow}>
                <TouchableOpacity style={styles.modalCancelBtn} onPress={() => setManualModalVisible(false)}>
                  <Text style={styles.modalCancelText}>{t('common.cancel')}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.modalSubmitBtn} onPress={handleRequestManual}>
                  <Text style={styles.modalSubmitText}>{t('common.submit')}</Text>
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
  actionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  sectionHeading: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E293B',
    flex: 1,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#D97706',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
  },
  addBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 11,
  },
  spareCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
    padding: 10,
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  spareThumb: {
    width: 70,
    height: 70,
    borderRadius: 6,
    backgroundColor: '#F1F5F9',
  },
  spareInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  spareName: {
    color: '#0F172A',
    fontSize: 13,
    fontWeight: '700',
  },
  spareMeta: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 1,
  },
  sellerText: {
    color: '#64748B',
    fontSize: 10,
    marginTop: 1,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  priceVal: {
    color: '#D97706',
    fontSize: 13,
    fontWeight: '800',
  },
  buyBtn: {
    backgroundColor: '#FEF3C7',
    borderColor: '#FDE68A',
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  buyBtnText: {
    color: '#B45309',
    fontSize: 11,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 12,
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
    marginBottom: 6,
  },
  cardTitle: {
    color: '#0F172A',
    fontSize: 13,
    fontWeight: '700',
  },
  cardSubtitle: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 1,
  },
  rfqStatusBadge: {
    backgroundColor: '#FFFBEB',
    borderColor: '#FDE68A',
    borderWidth: 1,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  rfqStatusText: {
    color: '#B45309',
    fontSize: 9,
    fontWeight: '800',
  },
  manualBadge: {
    backgroundColor: '#ECFDF5',
    borderColor: '#10B981',
    borderWidth: 1,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  manualBadgeText: {
    color: '#059669',
    fontSize: 9,
    fontWeight: '800',
  },
  downloadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#D97706',
    paddingVertical: 7,
    borderRadius: 6,
    marginTop: 8,
  },
  downloadText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 11,
  },
  metaText: {
    color: '#64748B',
    fontSize: 11,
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
  formRow: {
    flexDirection: 'row',
    gap: 8,
  },
  formCol: {
    flex: 1,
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
