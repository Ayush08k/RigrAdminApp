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
            <Ionicons name="shield-checkmark" size={18} color="#34D399" />
            <View style={{ flex: 1 }}>
              <Text style={styles.itemTitle}>Business Verification</Text>
              <Text style={styles.itemDesc}>Every owner is verified with government PAN and GSTIN before listing machinery.</Text>
            </View>
          </View>

          <View style={styles.itemRow}>
            <Ionicons name="lock-closed" size={18} color="#38BDF8" />
            <View style={{ flex: 1 }}>
              <Text style={styles.itemTitle}>Anonymity & Privacy</Text>
              <Text style={styles.itemDesc}>Direct phone numbers are masked on public discussion boards to prevent off-platform disintermediation.</Text>
            </View>
          </View>

          <View style={styles.itemRow}>
            <Ionicons name="cube" size={18} color="#F59E0B" />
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
    backgroundColor: 'rgba(5, 8, 15, 0.82)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  header: {
    alignItems: 'center',
    marginBottom: 16,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F59E0B20',
    borderWidth: 1,
    borderColor: '#F59E0B',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  title: {
    color: '#F8FAFC',
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    color: '#94A3B8',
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
    backgroundColor: '#0F172A',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#283548',
    alignItems: 'flex-start',
  },
  itemTitle: {
    color: '#F8FAFC',
    fontSize: 13,
    fontWeight: '700',
  },
  itemDesc: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 2,
    lineHeight: 15,
  },
  closeBtn: {
    backgroundColor: '#F59E0B',
    paddingVertical: 11,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  closeBtnText: {
    color: '#0F172A',
    fontWeight: '800',
    fontSize: 13,
  }
});
