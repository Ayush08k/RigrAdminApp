import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  TextInput, 
  Alert 
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppStore, showAppAlert } from '@/src/store';
import { generateAliasOptions, generateAlias } from '@/src/services/aliasGenerator';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function KYCScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { user, updateUserAlias, submitKYC } = useAppStore();

  const [businessName, setBusinessName] = useState(user?.businessName || '');
  const [businessType, setBusinessType] = useState(user?.businessType || 'proprietorship');
  const [panNumber, setPanNumber] = useState(user?.panNumber || '');
  const [gstin, setGstin] = useState(user?.gstin || '');
  const [selectedAlias, setSelectedAlias] = useState(user?.aliasName || generateAlias());
  const [aliasOptions, setAliasOptions] = useState<string[]>(() => generateAliasOptions(4));
  const [hasUploadedPanDoc, setHasUploadedPanDoc] = useState(true);
  const [hasUploadedGstDoc, setHasUploadedGstDoc] = useState(true);

  const handleShuffleAlias = () => {
    const newOptions = generateAliasOptions(4);
    setAliasOptions(newOptions);
    setSelectedAlias(newOptions[0]);
    updateUserAlias(newOptions[0]);
  };

  const handleSelectAlias = (alias: string) => {
    setSelectedAlias(alias);
    updateUserAlias(alias);
  };

  const handleSubmit = () => {
    if (!businessName.trim() || !panNumber.trim()) {
      showAppAlert('Required Fields', 'Please enter Business Name and PAN Number.', 'warning');
      return;
    }

    submitKYC({
      businessName,
      businessType: businessType as any,
      panNumber: panNumber.toUpperCase(),
      gstin: gstin.toUpperCase(),
      aliasName: selectedAlias
    });

    showAppAlert(
      'KYC Submitted', 
      'Your business verification documents have been submitted to RIGR Operations. Verification typically takes under 4 hours.',
      'success',
      () => router.back()
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerBox}>
        <Ionicons name="shield-checkmark" size={32} color="#D97706" />
        <Text style={styles.title}>{t('kyc.title')}</Text>
        <Text style={styles.subtitle}>{t('kyc.subtitle')}</Text>

        {/* Current Status Badge */}
        <View style={[
          styles.statusBadge, 
          user?.kycStatus === 'verified' ? styles.statusVerified : styles.statusPending
        ]}>
          <Text style={[
            styles.statusBadgeText,
            { color: user?.kycStatus === 'verified' ? '#059669' : '#D97706' }
          ]}>
            {user?.kycStatus === 'verified' ? t('kyc.statusVerified') : t('kyc.statusPending')}
          </Text>
        </View>
      </View>

      {/* 1. Identity & Alias Selection (Feature 20) */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>{t('kyc.aliasTitle')}</Text>
        <Text style={styles.sectionDesc}>{t('kyc.aliasSubtitle')}</Text>

        <View style={styles.activeAliasBox}>
          <Ionicons name="finger-print" size={24} color="#D97706" />
          <View style={{ flex: 1 }}>
            <Text style={styles.activeAliasLabel}>Selected Public Handle:</Text>
            <Text style={styles.activeAliasValue}>{selectedAlias}</Text>
          </View>
          <TouchableOpacity style={styles.shuffleBtn} onPress={handleShuffleAlias}>
            <Ionicons name="shuffle" size={16} color="#FFFFFF" />
            <Text style={styles.shuffleBtnText}>Shuffle</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.subLabel}>{t('kyc.orPickAlias')}</Text>
        <View style={styles.aliasGrid}>
          {aliasOptions.map(opt => (
            <TouchableOpacity 
              key={opt}
              style={[styles.aliasChip, selectedAlias === opt && styles.aliasChipActive]}
              onPress={() => handleSelectAlias(opt)}
            >
              <Text style={[styles.aliasChipText, selectedAlias === opt && styles.aliasChipTextActive]}>
                {opt}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* 2. Business Details */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Business Registration</Text>

        <Text style={styles.fieldLabel}>{t('kyc.businessName')} *</Text>
        <TextInput 
          style={styles.textInput}
          placeholder={t('kyc.businessNamePlaceholder')}
          placeholderTextColor="#94A3B8"
          value={businessName}
          onChangeText={setBusinessName}
        />

        <Text style={styles.fieldLabel}>{t('kyc.businessType')}</Text>
        <View style={styles.typeRow}>
          {[
            { id: 'proprietorship', label: 'Proprietorship' },
            { id: 'partnership', label: 'Partnership' },
            { id: 'pvt_ltd', label: 'Pvt Ltd' }
          ].map(tp => (
            <TouchableOpacity 
              key={tp.id}
              style={[styles.typeBtn, businessType === tp.id && styles.typeBtnActive]}
              onPress={() => setBusinessType(tp.id as any)}
            >
              <Text style={[styles.typeBtnText, businessType === tp.id && styles.typeBtnTextActive]}>
                {tp.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.fieldLabel}>{t('kyc.panNumber')} *</Text>
        <TextInput 
          style={styles.textInput}
          placeholder={t('kyc.panPlaceholder')}
          placeholderTextColor="#94A3B8"
          autoCapitalize="characters"
          value={panNumber}
          onChangeText={setPanNumber}
        />

        <Text style={styles.fieldLabel}>{t('kyc.gstin')}</Text>
        <TextInput 
          style={styles.textInput}
          placeholder={t('kyc.gstinPlaceholder')}
          placeholderTextColor="#94A3B8"
          autoCapitalize="characters"
          value={gstin}
          onChangeText={setGstin}
        />
      </View>

      {/* 3. Document Attachments */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Document Attachments</Text>

        {/* PAN Document Box */}
        <TouchableOpacity 
          style={styles.docUploadBox}
          onPress={() => setHasUploadedPanDoc(true)}
        >
          <Ionicons 
            name={hasUploadedPanDoc ? "document-attach" : "cloud-upload-outline"} 
            size={22} 
            color={hasUploadedPanDoc ? "#059669" : "#64748B"} 
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.docUploadTitle}>{t('kyc.uploadPan')}</Text>
            <Text style={styles.docUploadSubtitle}>
              {hasUploadedPanDoc ? 'PAN_CARD_SCAN.PDF (Attached)' : 'Tap to capture / upload PDF/JPEG'}
            </Text>
          </View>
          <Ionicons name="checkmark-circle" size={18} color="#059669" />
        </TouchableOpacity>

        {/* GST Document Box */}
        <TouchableOpacity 
          style={styles.docUploadBox}
          onPress={() => setHasUploadedGstDoc(true)}
        >
          <Ionicons 
            name={hasUploadedGstDoc ? "document-attach" : "cloud-upload-outline"} 
            size={22} 
            color={hasUploadedGstDoc ? "#059669" : "#64748B"} 
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.docUploadTitle}>{t('kyc.uploadGst')}</Text>
            <Text style={styles.docUploadSubtitle}>
              {hasUploadedGstDoc ? 'GST_REGISTRATION_CERT.PDF (Attached)' : 'Tap to upload certificate'}
            </Text>
          </View>
          <Ionicons name="checkmark-circle" size={18} color="#059669" />
        </TouchableOpacity>
      </View>

      {/* Submit Button */}
      <TouchableOpacity 
        style={styles.submitBtn}
        onPress={handleSubmit}
        activeOpacity={0.8}
      >
        <Ionicons name="checkmark-done" size={18} color="#FFFFFF" />
        <Text style={styles.submitBtnText}>{t('kyc.submitKyc')}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  headerBox: {
    alignItems: 'center',
    marginBottom: 20,
    paddingTop: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 8,
  },
  subtitle: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 4,
    paddingHorizontal: 20,
  },
  statusBadge: {
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
  },
  statusVerified: {
    backgroundColor: '#ECFDF5',
    borderColor: '#10B981',
  },
  statusPending: {
    backgroundColor: '#FFFBEB',
    borderColor: '#FDE68A',
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: '800',
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  sectionDesc: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 3,
    marginBottom: 12,
    lineHeight: 16,
  },
  activeAliasBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  activeAliasLabel: {
    color: '#64748B',
    fontSize: 10,
    textTransform: 'uppercase',
  },
  activeAliasValue: {
    color: '#D97706',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 1,
  },
  shuffleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#D97706',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  shuffleBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 11,
  },
  subLabel: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 12,
    marginBottom: 6,
  },
  aliasGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  aliasChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  aliasChipActive: {
    borderColor: '#D97706',
    backgroundColor: '#FEF3C7',
  },
  aliasChipText: {
    color: '#475569',
    fontSize: 12,
  },
  aliasChipTextActive: {
    color: '#B45309',
    fontWeight: '700',
  },
  fieldLabel: {
    color: '#334155',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 4,
  },
  textInput: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    color: '#0F172A',
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 13,
  },
  typeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  typeBtn: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  typeBtnActive: {
    borderColor: '#D97706',
    backgroundColor: '#FEF3C7',
  },
  typeBtnText: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '600',
  },
  typeBtnTextActive: {
    color: '#B45309',
    fontWeight: '700',
  },
  docUploadBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    padding: 12,
    marginTop: 10,
  },
  docUploadTitle: {
    color: '#0F172A',
    fontSize: 13,
    fontWeight: '600',
  },
  docUploadSubtitle: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 2,
  },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#D97706',
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 8,
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
  }
});
