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
                  color={order.paymentStatus === 'advance_paid' ? "#34D399" : "#FBBF24"} 
                />
                <Text style={[
                  styles.paymentText,
                  { color: order.paymentStatus === 'advance_paid' ? "#34D399" : "#FBBF24" }
                ]}>
                  {order.paymentStatus === 'advance_paid' ? t('orders.paymentAdvancePaid') : t('orders.paymentPending')}
                </Text>
              </View>
            </View>

            {/* Client & Site Info */}
            <View style={styles.detailBox}>
              <View style={styles.detailRow}>
                <Ionicons name="business-outline" size={14} color="#94A3B8" />
                <Text style={styles.detailText}><Text style={styles.detailBold}>{order.clientName}</Text></Text>
              </View>
              <View style={styles.detailRow}>
                <Ionicons name="location-outline" size={14} color="#94A3B8" />
                <Text style={styles.detailText}>{order.siteLocation}</Text>
              </View>
              <View style={styles.detailRow}>
                <Ionicons name="calendar-outline" size={14} color="#94A3B8" />
                <Text style={styles.detailText}>
                  {order.startDate} to {order.endDate} • {order.rentalType === 'wet_with_operator' ? t('orders.wet') : t('orders.dry')}
                </Text>
              </View>
              <View style={styles.detailRow}>
                <Ionicons name="cash-outline" size={14} color="#F59E0B" />
                <Text style={[styles.detailText, { color: '#F59E0B', fontWeight: '700' }]}>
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
                          color={isDone ? '#0F172A' : '#64748B'} 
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
                <Ionicons name="arrow-forward-circle" size={16} color="#0F172A" />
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
    backgroundColor: '#0B0F19',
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
    color: '#F8FAFC',
  },
  sectionSubtitle: {
    fontSize: 11,
    color: '#94A3B8',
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
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
  },
  filterBtnActive: {
    borderColor: '#F59E0B',
    backgroundColor: '#F59E0B20',
  },
  filterText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94A3B8',
  },
  filterTextActive: {
    color: '#F59E0B',
  },
  orderCard: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
    padding: 14,
    marginBottom: 16,
  },
  orderCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderBottomWidth: 1,
    borderBottomColor: '#283548',
    paddingBottom: 10,
    marginBottom: 10,
  },
  orderCode: {
    color: '#F59E0B',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  equipmentTitle: {
    color: '#F8FAFC',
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
    backgroundColor: '#064E3B40',
    borderColor: '#059669',
  },
  payPending: {
    backgroundColor: '#78350F40',
    borderColor: '#D97706',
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
    color: '#CBD5E1',
    fontSize: 12,
    flex: 1,
  },
  detailBold: {
    fontWeight: '700',
    color: '#F8FAFC',
  },
  pipelineContainer: {
    backgroundColor: '#0F172A',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#283548',
  },
  pipelineTitle: {
    color: '#94A3B8',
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
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#475569',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  stepDotDone: {
    backgroundColor: '#F59E0B',
    borderColor: '#F59E0B',
  },
  stepDotCurrent: {
    borderColor: '#38BDF8',
    borderWidth: 2,
  },
  stepLabel: {
    fontSize: 9,
    color: '#64748B',
    textAlign: 'center',
  },
  stepLabelDone: {
    color: '#CBD5E1',
    fontWeight: '600',
  },
  stepLabelCurrent: {
    color: '#38BDF8',
    fontWeight: '700',
  },
  advanceBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#F59E0B',
    paddingVertical: 9,
    borderRadius: 8,
    marginTop: 12,
  },
  advanceBtnText: {
    color: '#0F172A',
    fontWeight: '700',
    fontSize: 12,
  }
});
