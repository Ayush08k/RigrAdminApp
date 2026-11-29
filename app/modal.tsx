import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';

export default function ModalScreen() {
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.header}>
          <View style={styles.iconCircle}>
            <Ionicons name="construct" size={24} color="#F59E0B" />
          </View>
          <Text style={styles.title}>RIGR Platform Standards</Text>
          <Text style={styles.subtitle}>Verified Vendor Network & Quality Guidelines</Text>
        </View>

        <ScrollView style={styles.scroll}>
          <View style={styles.itemRow}>
            <Ionicons name="shield-checkmark" size={18} color="#059669" />
            <View style={{ flex: 1 }}>
              <Text style={styles.itemTitle}>Business Verification</Text>
              <Text style={styles.itemDesc}>Every owner is verified with government PAN and GSTIN before listing machinery.</Text>
            </View>
          </View>

          <View style={styles.itemRow}>
            <Ionicons name="lock-closed" size={18} color="#D97706" />
            <View style={{ flex: 1 }}>
              <Text style={styles.itemTitle}>Anonymity & Privacy</Text>
              <Text style={styles.itemDesc}>Direct phone numbers are masked on public discussion boards to prevent off-platform disintermediation.</Text>
            </View>
          </View>

          <View style={styles.itemRow}>
            <Ionicons name="cube" size={18} color="#EA580C" />
            <View style={{ flex: 1 }}>
              <Text style={styles.itemTitle}>Secure Yard Parking</Text>
              <Text style={styles.itemDesc}>Authorized machinery staging depots across Indian logistics corridors with 24/7 security.</Text>
            </View>
          </View>
        </ScrollView>

        <TouchableOpacity 
          style={styles.closeBtn}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Text style={styles.closeBtnText}>Done</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 6,
  },
  header: {
    alignItems: 'center',
    marginBottom: 16,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#FDE68A',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  title: {
    color: '#0F172A',
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    color: '#64748B',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 2,
  },
  scroll: {
    maxHeight: 220,
    marginVertical: 10,
  },
  itemRow: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'flex-start',
  },
  itemTitle: {
    color: '#0F172A',
    fontSize: 13,
    fontWeight: '700',
  },
  itemDesc: {
    color: '#475569',
    fontSize: 11,
    marginTop: 2,
    lineHeight: 15,
  },
  closeBtn: {
    backgroundColor: '#D97706',
    paddingVertical: 11,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  closeBtnText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13,
  }
});
