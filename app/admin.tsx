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
import { CustomConfirmModal } from '@/src/components/CustomConfirmModal';

export default function AdminScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { 
    user, 
    setKycStatusByAdmin, 
    posts, 
    deletePostByAdmin, 
    serviceRequests, 
    updateServiceRequestStatus 
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<'kyc' | 'moderation' | 'requests'>('kyc');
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

  const handleApproveKYC = () => {
    if (user) {
      setConfirmConfig({
        visible: true,
        title: 'Approve Business KYC?',
        message: `Confirm approving verified status for ${user.businessName} (PAN: ${user.panNumber})? The owner will receive immediate verified trading privileges.`,
        confirmText: 'Approve KYC',
        type: 'success',
        onConfirm: () => {
          setKycStatusByAdmin(user.id, 'verified');
          setConfirmConfig(prev => ({ ...prev, visible: false }));
        }
      });
    }
  };

  const handleRejectKYC = () => {
    if (user) {
      setConfirmConfig({
        visible: true,
        title: 'Reject KYC Submission?',
        message: `Reject ${user.businessName}'s KYC with reason: "PAN document clarity low; please re-upload clear scan"?`,
        confirmText: 'Confirm Rejection',
        type: 'danger',
        onConfirm: () => {
          setKycStatusByAdmin(user.id, 'rejected', 'PAN document clarity low; please re-upload.');
          setConfirmConfig(prev => ({ ...prev, visible: false }));
        }
      });
    }
  };

  const handleAssignTech = (reqId: string) => {
    updateServiceRequestStatus(reqId, 'assigned', {
      name: 'Ramesh Verma (Chief Heavy Tech)',
      phone: '+91 98110 99887'
    });
    showAppAlert('Assigned', 'Technician dispatched to the site!', 'success');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>RIGR Operations Console</Text>
          <Text style={styles.subtitle}>Back-Office KYC, Moderation & Dispatch Management</Text>
        </View>
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <Ionicons name="close-circle" size={24} color="#64748B" />
        </TouchableOpacity>
      </View>

      {/* Tab Switcher */}
      <View style={styles.navRow}>
        {[
          { id: 'kyc', label: 'KYC Reviews', icon: 'shield-checkmark' },
          { id: 'moderation', label: 'Flagged Content', icon: 'flag' },
          { id: 'requests', label: 'Service Dispatches', icon: 'build' }
        ].map(tb => (
          <TouchableOpacity 
            key={tb.id}
            style={[styles.navBtn, activeTab === tb.id && styles.navBtnActive]}
            onPress={() => setActiveTab(tb.id as any)}
          >
            <Ionicons 
              name={tb.icon as any} 
              size={14} 
              color={activeTab === tb.id ? '#D97706' : '#64748B'} 
            />
            <Text style={[styles.navBtnText, activeTab === tb.id && styles.navBtnTextActive]}>
              {tb.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* TAB 1: KYC REVIEWER */}
      {activeTab === 'kyc' && (
        <View style={styles.tabContent}>
          <Text style={styles.tabHeading}>Owner KYC Verification Queue</Text>
          {user ? (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View>
                  <Text style={styles.cardTitle}>{user.businessName}</Text>
                  <Text style={styles.cardSubtitle}>Phone: {user.phoneNumber} • Real Name: {user.realName}</Text>
                </View>
                <View style={[
                  styles.statusBadge, 
                  user.kycStatus === 'verified' ? styles.statusVerified : styles.statusPending
                ]}>
                  <Text style={[
                    styles.statusBadgeText,
                    { color: user.kycStatus === 'verified' ? '#059669' : '#D97706' }
                  ]}>
                    {user.kycStatus.toUpperCase()}
                  </Text>
                </View>
              </View>

              <View style={styles.docRow}>
                <View style={styles.docCol}>
                  <Text style={styles.docLabel}>PAN NUMBER</Text>
                  <Text style={styles.docVal}>{user.panNumber || 'AAACA1234K'}</Text>
                </View>
                <View style={styles.docCol}>
                  <Text style={styles.docLabel}>GSTIN</Text>
                  <Text style={styles.docVal}>{user.gstin || '27AAACA1234K1Z2'}</Text>
                </View>
                <View style={styles.docCol}>
                  <Text style={styles.docLabel}>PUBLIC ALIAS</Text>
                  <Text style={[styles.docVal, { color: '#D97706' }]}>{user.aliasName}</Text>
                </View>
              </View>

              <View style={styles.btnRow}>
                <TouchableOpacity 
                  style={[styles.actionBtn, styles.approveBtn]}
                  onPress={handleApproveKYC}
                >
                  <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                  <Text style={styles.actionBtnText}>Approve Business KYC</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[styles.actionBtn, styles.rejectBtn]}
                  onPress={handleRejectKYC}
                >
                  <Ionicons name="close" size={16} color="#475569" />
                  <Text style={[styles.actionBtnText, { color: '#475569' }]}>Reject with Reason</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <Text style={styles.emptyText}>No pending KYC submissions.</Text>
          )}
        </View>
      )}

      {/* TAB 2: MODERATION QUEUE */}
      {activeTab === 'moderation' && (
        <View style={styles.tabContent}>
          <Text style={styles.tabHeading}>Automated Filter & Disintermediation Queue</Text>
          {posts.filter(p => p.hasMaskedPhone || p.hasCensoredProfanity).map(post => (
            <View key={post.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{post.title}</Text>
                <Text style={styles.flagBadge}>PHONE DETECTED</Text>
              </View>
              <Text style={styles.metaText}>Author: {post.authorAlias}</Text>
              
              <View style={styles.diffBox}>
                <Text style={styles.diffLabel}>RAW SUBMISSION (RESTRICTED AUDIT):</Text>
                <Text style={styles.diffRaw}>{post.contentRaw}</Text>
                <Text style={[styles.diffLabel, { marginTop: 6 }]}>SANITIZED OUTPUT:</Text>
                <Text style={styles.diffSanitized}>{post.contentSanitized}</Text>
              </View>

              <TouchableOpacity 
                style={styles.deletePostBtn}
                onPress={() => {
                  setConfirmConfig({
                    visible: true,
                    title: 'Delete Flagged Post?',
                    message: `Are you sure you want to permanently delete "${post.title}" by ${post.authorAlias}?`,
                    confirmText: 'Delete Post',
                    type: 'danger',
                    onConfirm: () => {
                      deletePostByAdmin(post.id);
                      setConfirmConfig(prev => ({ ...prev, visible: false }));
                    }
                  });
                }}
              >
                <Ionicons name="trash-outline" size={14} color="#EF4444" />
                <Text style={styles.deletePostText}>Delete Violating Post</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      {/* TAB 3: SERVICE DISPATCH */}
      {activeTab === 'requests' && (
        <View style={styles.tabContent}>
          <Text style={styles.tabHeading}>Technician & Operator Dispatch Tickets</Text>
          {serviceRequests.map(req => (
            <View key={req.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View>
                  <Text style={styles.cardTitle}>{req.equipmentTitle}</Text>
                  <Text style={styles.cardSubtitle}>{req.requestType.toUpperCase()} REQUEST • {req.urgency.toUpperCase()}</Text>
                </View>
                <View style={styles.reqStatus}>
                  <Text style={styles.reqStatusText}>{req.status.toUpperCase()}</Text>
                </View>
              </View>

              <Text style={styles.descText}>{req.description}</Text>
              <Text style={styles.metaText}>Location: {req.locationAddress}, {req.city}</Text>

              {req.assignedContact ? (
                <View style={styles.assignedBox}>
                  <Ionicons name="checkmark-circle" size={14} color="#059669" />
                  <Text style={styles.assignedText}>Assigned: {req.assignedContact.name} ({req.assignedContact.phone})</Text>
                </View>
              ) : (
                <TouchableOpacity 
                  style={styles.dispatchBtn}
                  onPress={() => handleAssignTech(req.id)}
                >
                  <Ionicons name="person-add" size={14} color="#FFFFFF" />
                  <Text style={styles.dispatchBtnText}>Assign Partner Technician</Text>
                </TouchableOpacity>
              )}
            </View>
          ))}
        </View>
      )}

      {/* Operations Custom Confirm Dialog */}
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
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  closeBtn: {
    padding: 4,
  },
  navRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  navBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  navBtnActive: {
    borderColor: '#D97706',
    backgroundColor: '#FEF3C7',
  },
  navBtnText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748B',
  },
  navBtnTextActive: {
    color: '#B45309',
    fontWeight: '700',
  },
  tabContent: {
    gap: 12,
  },
  tabHeading: {
    color: '#1E293B',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    marginBottom: 12,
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
    marginBottom: 10,
  },
  cardTitle: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '700',
  },
  cardSubtitle: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 1,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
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
    fontSize: 10,
    fontWeight: '800',
  },
  docRow: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 10,
    marginBottom: 12,
  },
  docCol: {
    flex: 1,
  },
  docLabel: {
    fontSize: 9,
    color: '#64748B',
  },
  docVal: {
    fontSize: 11,
    color: '#0F172A',
    fontWeight: '700',
    marginTop: 1,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 9,
    borderRadius: 8,
  },
  approveBtn: {
    backgroundColor: '#059669',
  },
  rejectBtn: {
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 11,
  },
  emptyText: {
    color: '#64748B',
    fontSize: 12,
  },
  flagBadge: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FCA5A5',
    borderWidth: 1,
    color: '#DC2626',
    fontSize: 9,
    fontWeight: '800',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  metaText: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 2,
  },
  diffBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 8,
    marginVertical: 8,
  },
  diffLabel: {
    color: '#64748B',
    fontSize: 9,
    fontWeight: '700',
  },
  diffRaw: {
    color: '#DC2626',
    fontSize: 11,
    marginTop: 2,
  },
  diffSanitized: {
    color: '#059669',
    fontSize: 11,
    marginTop: 2,
  },
  deletePostBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  deletePostText: {
    color: '#DC2626',
    fontSize: 11,
    fontWeight: '600',
  },
  reqStatus: {
    backgroundColor: '#FFFBEB',
    borderColor: '#FDE68A',
    borderWidth: 1,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  reqStatusText: {
    color: '#B45309',
    fontSize: 10,
    fontWeight: '800',
  },
  descText: {
    color: '#475569',
    fontSize: 12,
    marginTop: 6,
  },
  dispatchBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#D97706',
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 10,
  },
  dispatchBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 11,
  },
  assignedBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#10B981',
    padding: 8,
    borderRadius: 6,
    marginTop: 10,
  },
  assignedText: {
    color: '#059669',
    fontSize: 11,
    fontWeight: '600',
  }
});
