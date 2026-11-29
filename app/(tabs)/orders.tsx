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
import { useAppStore } from '@/src/store';
import { Order, OrderFulfillmentStatus } from '@/src/types';
import { Ionicons } from '@expo/vector-icons';
import { CustomConfirmModal } from '@/src/components/CustomConfirmModal';

const MILESTONES: { key: OrderFulfillmentStatus; label: string; icon: string }[] = [
  { key: 'confirmed', label: 'Confirmed', icon: 'checkmark-circle' },
  { key: 'dispatched', label: 'Dispatched', icon: 'trail-sign' },
  { key: 'active_on_site', label: 'On Site', icon: 'business' },
  { key: 'work_completed', label: 'Completed', icon: 'flag' },
  { key: 'returned_to_yard', label: 'Returned', icon: 'cube' }
];

export default function OrdersScreen() {
  const { t } = useTranslation();
  const { orders, updateOrderMilestone } = useAppStore();
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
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

  const getStepIndex = (status: OrderFulfillmentStatus) => {
    return MILESTONES.findIndex(m => m.key === status);
  };

  const handleAdvanceMilestone = (order: Order) => {
    const currentIndex = getStepIndex(order.fulfillmentStatus);
    if (currentIndex < MILESTONES.length - 1) {
      const nextStep = MILESTONES[currentIndex + 1];
      setConfirmConfig({
        visible: true,
        title: `Advance to '${nextStep.label}'?`,
        message: `Confirm moving Order ${order.orderCode} (${order.equipmentTitle}) to '${nextStep.label}'? The client project and operations team will be notified in real time.`,
        confirmText: `Confirm: ${nextStep.label}`,
        type: 'info',
        onConfirm: () => {
          updateOrderMilestone(order.id, nextStep.key);
          setConfirmConfig(prev => ({ ...prev, visible: false }));
        }
      });
    }
  };

  const filteredOrders = orders.filter(o => {
    if (filter === 'active') return o.fulfillmentStatus !== 'returned_to_yard' && o.fulfillmentStatus !== 'cancelled';
    if (filter === 'completed') return o.fulfillmentStatus === 'returned_to_yard';
    return true;
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.sectionTitle}>{t('orders.title')}</Text>
          <Text style={styles.sectionSubtitle}>{t('orders.subtitle')}</Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterRow}>
        {(['all', 'active', 'completed'] as const).map(f => (
          <TouchableOpacity 
            key={f}
            style={[styles.filterBtn, filter === f && styles.filterBtnActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Orders List */}
      {filteredOrders.map(order => {
        const currentStep = getStepIndex(order.fulfillmentStatus);
        const canAdvance = currentStep < MILESTONES.length - 1;

        return (
          <View key={order.id} style={styles.orderCard}>
            {/* Order Header */}
            <View style={styles.orderCardHeader}>
              <View>
                <Text style={styles.orderCode}>{order.orderCode}</Text>
                <Text style={styles.equipmentTitle}>{order.equipmentTitle}</Text>
              </View>
              <View style={[
                styles.paymentBadge, 
                order.paymentStatus === 'advance_paid' ? styles.payPaid : styles.payPending
              ]}>
                <Ionicons 
                  name={order.paymentStatus === 'advance_paid' ? "checkmark-circle" : "time"} 
                  size={12} 
                  color={order.paymentStatus === 'advance_paid' ? "#059669" : "#D97706"} 
                />
                <Text style={[
                  styles.paymentText,
                  { color: order.paymentStatus === 'advance_paid' ? "#059669" : "#D97706" }
                ]}>
                  {order.paymentStatus === 'advance_paid' ? t('orders.paymentAdvancePaid') : t('orders.paymentPending')}
                </Text>
              </View>
            </View>

            {/* Client & Site Info */}
            <View style={styles.detailBox}>
              <View style={styles.detailRow}>
                <Ionicons name="business-outline" size={14} color="#64748B" />
                <Text style={styles.detailText}><Text style={styles.detailBold}>{order.clientName}</Text></Text>
              </View>
              <View style={styles.detailRow}>
                <Ionicons name="location-outline" size={14} color="#64748B" />
                <Text style={styles.detailText}>{order.siteLocation}</Text>
              </View>
              <View style={styles.detailRow}>
                <Ionicons name="calendar-outline" size={14} color="#64748B" />
                <Text style={styles.detailText}>
                  {order.startDate} to {order.endDate} • {order.rentalType === 'wet_with_operator' ? t('orders.wet') : t('orders.dry')}
                </Text>
              </View>
              <View style={styles.detailRow}>
                <Ionicons name="cash-outline" size={14} color="#D97706" />
                <Text style={[styles.detailText, { color: '#D97706', fontWeight: '700' }]}>
                  ₹{(order.agreedRate).toLocaleString('en-IN')}/{order.ratePeriod}
                </Text>
              </View>
            </View>

            {/* Visual Milestone Pipeline Tracker */}
            <View style={styles.pipelineContainer}>
              <Text style={styles.pipelineTitle}>Fulfillment Pipeline:</Text>
              <View style={styles.pipelineSteps}>
                {MILESTONES.map((step, idx) => {
                  const isDone = idx <= currentStep;
                  const isCurrent = idx === currentStep;

                  return (
                    <View key={step.key} style={styles.stepCol}>
                      <View style={[
                        styles.stepDot,
                        isDone && styles.stepDotDone,
                        isCurrent && styles.stepDotCurrent
                      ]}>
                        <Ionicons 
                          name={step.icon as any} 
                          size={11} 
                          color={isDone ? '#FFFFFF' : '#64748B'} 
                        />
                      </View>
                      <Text style={[
                        styles.stepLabel,
                        isDone && styles.stepLabelDone,
                        isCurrent && styles.stepLabelCurrent
                      ]}>
                        {step.label}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>

            {/* Advance Milestone Action */}
            {canAdvance && (
              <TouchableOpacity 
                style={styles.advanceBtn}
                onPress={() => handleAdvanceMilestone(order)}
                activeOpacity={0.8}
              >
                <Ionicons name="arrow-forward-circle" size={16} color="#FFFFFF" />
                <Text style={styles.advanceBtnText}>
                  Advance to: {MILESTONES[currentStep + 1].label}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        );
      })}

      {/* Confirmation Dialog */}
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
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 30,
  },
  headerRow: {
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  sectionSubtitle: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 1,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 10,
  },
  filterBtn: {
    flex: 1,
    paddingVertical: 7,
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  filterBtnActive: {
    borderColor: '#D97706',
    backgroundColor: '#FEF3C7',
  },
  filterText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#64748B',
  },
  filterTextActive: {
    color: '#B45309',
  },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  orderCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    paddingBottom: 10,
    marginBottom: 10,
  },
  orderCode: {
    color: '#D97706',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  equipmentTitle: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '700',
    marginTop: 2,
  },
  paymentBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  payPaid: {
    backgroundColor: '#ECFDF5',
    borderColor: '#10B981',
  },
  payPending: {
    backgroundColor: '#FFFBEB',
    borderColor: '#F59E0B',
  },
  paymentText: {
    fontSize: 10,
    fontWeight: '700',
  },
  detailBox: {
    gap: 6,
    marginBottom: 14,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    color: '#475569',
    fontSize: 12,
    flex: 1,
  },
  detailBold: {
    fontWeight: '700',
    color: '#0F172A',
  },
  pipelineContainer: {
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  pipelineTitle: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  pipelineSteps: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stepCol: {
    alignItems: 'center',
    flex: 1,
  },
  stepDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  stepDotDone: {
    backgroundColor: '#D97706',
    borderColor: '#D97706',
  },
  stepDotCurrent: {
    borderColor: '#D97706',
    borderWidth: 2,
    backgroundColor: '#FEF3C7',
  },
  stepLabel: {
    fontSize: 9,
    color: '#64748B',
    textAlign: 'center',
  },
  stepLabelDone: {
    color: '#0F172A',
    fontWeight: '600',
  },
  stepLabelCurrent: {
    color: '#D97706',
    fontWeight: '700',
  },
  advanceBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#D97706',
    paddingVertical: 9,
    borderRadius: 8,
    marginTop: 12,
  },
  advanceBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  }
});
