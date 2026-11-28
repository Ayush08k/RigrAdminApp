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
        <Ionicons name="shield-checkmark" size={32} color="#F59E0B" />
        <Text style={styles.title}>{t('kyc.title')}</Text>
        <Text style={styles.subtitle}>{t('kyc.subtitle')}</Text>

        {/* Current Status Badge */}
        <View style={[
          styles.statusBadge, 
          user?.kycStatus === 'verified' ? styles.statusVerified : styles.statusPending
        ]}>
          <Text style={[
            styles.statusBadgeText,
            { color: user?.kycStatus === 'verified' ? '#34D399' : '#FBBF24' }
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
          <Ionicons name="finger-print" size={24} color="#F59E0B" />
          <View style={{ flex: 1 }}>
            <Text style={styles.activeAliasLabel}>Selected Public Handle:</Text>
            <Text style={styles.activeAliasValue}>{selectedAlias}</Text>
          </View>
          <TouchableOpacity style={styles.shuffleBtn} onPress={handleShuffleAlias}>
            <Ionicons name="shuffle" size={16} color="#0F172A" />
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
          placeholderTextColor="#64748B"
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
          placeholderTextColor="#64748B"
          autoCapitalize="characters"
          value={panNumber}
          onChangeText={setPanNumber}
        />

        <Text style={styles.fieldLabel}>{t('kyc.gstin')}</Text>
        <TextInput 
          style={styles.textInput}
          placeholder={t('kyc.gstinPlaceholder')}
          placeholderTextColor="#64748B"
          autoCapitalize="characters"
          value={gstin}
          onChangeText={setGstin}
        />
      </View>

      {/* 3. Document Upload Previews */}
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
            color={hasUploadedPanDoc ? "#34D399" : "#64748B"} 
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.docUploadTitle}>{t('kyc.uploadPan')}</Text>
            <Text style={styles.docUploadSubtitle}>
              {hasUploadedPanDoc ? 'PAN_CARD_SCAN.PDF (Attached)' : 'Tap to capture / upload PDF/JPEG'}
            </Text>
          </View>
          <Ionicons name="checkmark-circle" size={18} color="#34D399" />
        </TouchableOpacity>

        {/* GST Document Box */}
        <TouchableOpacity 
          style={styles.docUploadBox}
          onPress={() => setHasUploadedGstDoc(true)}
        >
          <Ionicons 
            name={hasUploadedGstDoc ? "document-attach" : "cloud-upload-outline"} 
            size={22} 
            color={hasUploadedGstDoc ? "#34D399" : "#64748B"} 
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.docUploadTitle}>{t('kyc.uploadGst')}</Text>
            <Text style={styles.docUploadSubtitle}>
              {hasUploadedGstDoc ? 'GST_REGISTRATION_CERT.PDF (Attached)' : 'Tap to upload certificate'}
            </Text>
          </View>
          <Ionicons name="checkmark-circle" size={18} color="#34D399" />
        </TouchableOpacity>
      </View>

      {/* Submit Button */}
      <TouchableOpacity 
        style={styles.submitBtn}
        onPress={handleSubmit}
        activeOpacity={0.8}
      >
        <Ionicons name="checkmark-done" size={18} color="#0F172A" />
        <Text style={styles.submitBtnText}>{t('kyc.submitKyc')}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F19',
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
    color: '#F8FAFC',
    marginTop: 8,
  },
  subtitle: {
    fontSize: 12,
    color: '#94A3B8',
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
    backgroundColor: '#064E3B40',
    borderColor: '#059669',
  },
  statusPending: {
    backgroundColor: '#78350F40',
    borderColor: '#D97706',
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: '800',
  },
  sectionCard: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
    padding: 14,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  sectionDesc: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 3,
    marginBottom: 12,
    lineHeight: 16,
  },
  activeAliasBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#0F172A',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  activeAliasLabel: {
    color: '#64748B',
    fontSize: 10,
    textTransform: 'uppercase',
  },
  activeAliasValue: {
    color: '#F59E0B',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 1,
  },
  shuffleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#F59E0B',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  shuffleBtnText: {
    color: '#0F172A',
    fontWeight: '700',
    fontSize: 11,
  },
  subLabel: {
    fontSize: 11,
    color: '#94A3B8',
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
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: '#334155',
  },
  aliasChipActive: {
    borderColor: '#F59E0B',
    backgroundColor: '#F59E0B20',
  },
  aliasChipText: {
    color: '#94A3B8',
    fontSize: 12,
  },
  aliasChipTextActive: {
    color: '#F59E0B',
    fontWeight: '700',
  },
  fieldLabel: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 4,
  },
  textInput: {
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 8,
    color: '#F8FAFC',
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
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: '#334155',
  },
  typeBtnActive: {
    borderColor: '#38BDF8',
    backgroundColor: '#38BDF820',
  },
  typeBtnText: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '600',
  },
  typeBtnTextActive: {
    color: '#38BDF8',
    fontWeight: '700',
  },
  docUploadBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 8,
    padding: 12,
    marginTop: 10,
  },
  docUploadTitle: {
    color: '#F8FAFC',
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
    backgroundColor: '#F59E0B',
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 8,
  },
  submitBtnText: {
    color: '#0F172A',
    fontWeight: '800',
    fontSize: 14,
  }
});
