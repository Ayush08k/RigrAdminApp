import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAppStore } from '@/src/store';
import { CustomConfirmModal } from '@/src/components/CustomConfirmModal';

export default function ForgotPasswordScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { resetPasswordWithOtp } = useAppStore();

  const [email, setEmail] = useState('rajesh.owner@apexheavylift.com');
  const [generatedOtp, setGeneratedOtp] = useState<string | null>(null);
  const [enteredOtp, setEnteredOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // 1-Minute (60 seconds) Countdown Timer State
  const [countdown, setCountdown] = useState(0);
  const [otpDispatched, setOtpDispatched] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Modals state
  const [alertConfig, setAlertConfig] = useState<{
    visible: boolean;
    title: string;
    message: string;
    type: 'warning' | 'info' | 'success';
    onConfirm: () => void;
  }>({
    visible: false,
    title: '',
    message: '',
    type: 'info',
    onConfirm: () => {},
  });

  // Countdown timer effect
  useEffect(() => {
    if (countdown > 0) {
      timerRef.current = setTimeout(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    } else {
      if (timerRef.current) clearTimeout(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [countdown]);

  const handleSendOtp = () => {
    if (!email.trim() || !email.includes('@')) {
      setAlertConfig({
        visible: true,
        title: 'Invalid Email',
        message: 'Please enter a valid equipment owner email address.',
        type: 'warning',
        onConfirm: () => setAlertConfig(prev => ({ ...prev, visible: false })),
      });
      return;
    }

    // Generate simulated 1-time 6-digit OTP
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setOtpDispatched(true);
    // Start 1-minute (60 seconds) timer
    setCountdown(60);

    setAlertConfig({
      visible: true,
      title: '1-Time OTP Dispatched',
      message: `A 1-time password reset code (${code}) has been dispatched to ${email.trim()}. It is valid for 10 minutes. Resend is disabled for 60 seconds.`,
      type: 'info',
      onConfirm: () => setAlertConfig(prev => ({ ...prev, visible: false })),
    });
  };

  const handleVerifyAndReset = () => {
    if (!otpDispatched || !generatedOtp) {
      setAlertConfig({
        visible: true,
        title: 'OTP Required',
        message: 'Please request a 1-time reset OTP first.',
        type: 'warning',
        onConfirm: () => setAlertConfig(prev => ({ ...prev, visible: false })),
      });
      return;
    }

    if (enteredOtp.trim() !== generatedOtp) {
      setAlertConfig({
        visible: true,
        title: 'Incorrect OTP',
        message: 'The 6-digit OTP entered does not match the dispatched code. Please check and try again.',
        type: 'warning',
        onConfirm: () => setAlertConfig(prev => ({ ...prev, visible: false })),
      });
      return;
    }

    if (newPassword.length < 6) {
      setAlertConfig({
        visible: true,
        title: 'Weak Password',
        message: 'New password must be at least 6 characters long.',
        type: 'warning',
        onConfirm: () => setAlertConfig(prev => ({ ...prev, visible: false })),
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      setAlertConfig({
        visible: true,
        title: 'Passwords Do Not Match',
        message: 'The new password and confirmation password do not match.',
        type: 'warning',
        onConfirm: () => setAlertConfig(prev => ({ ...prev, visible: false })),
      });
      return;
    }

    const success = resetPasswordWithOtp(email.trim(), enteredOtp.trim(), newPassword);
    if (success) {
      setAlertConfig({
        visible: true,
        title: 'Password Successfully Reset',
        message: 'Your machinery owner account password has been updated. You can now log in with your new credentials.',
        type: 'success',
        onConfirm: () => {
          setAlertConfig(prev => ({ ...prev, visible: false }));
          router.replace('/login');
        },
      });
    }
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <KeyboardAvoidingView 
      style={styles.keyboardContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView 
        style={styles.container} 
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {/* Navigation Bar */}
        <View style={styles.topNavRow}>
          <TouchableOpacity 
            style={styles.backBtn}
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={18} color="#0F172A" />
            <Text style={styles.backText}>{t('auth.backToLogin')}</Text>
          </TouchableOpacity>
        </View>

        {/* Title & Explainer */}
        <View style={styles.headerBox}>
          <View style={styles.keyIconCircle}>
            <Ionicons name="key" size={24} color="#D97706" />
          </View>
          <Text style={styles.title}>{t('auth.resetPasswordTitle')}</Text>
          <Text style={styles.subtitle}>{t('auth.resetPasswordSubtitle')}</Text>
        </View>

        {/* STEP 1: Email & 1-Time OTP Request */}
        <View style={styles.stepCard}>
          <View style={styles.stepHeader}>
            <View style={styles.stepBadge}>
              <Text style={styles.stepBadgeText}>STEP 1</Text>
            </View>
            <Text style={styles.stepTitle}>Request 1-Time OTP</Text>
          </View>

          <Text style={styles.fieldLabel}>{t('auth.emailLabel')}</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="mail-outline" size={18} color="#64748B" style={styles.inputIcon} />
            <TextInput
              style={styles.textInput}
              placeholder={t('auth.emailPlaceholder')}
              placeholderTextColor="#94A3B8"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              editable={!otpDispatched || countdown === 0}
            />
          </View>

          {/* Action Row for OTP dispatch & 1-minute timer */}
          <View style={styles.otpActionRow}>
            <TouchableOpacity 
              style={[
                styles.sendOtpBtn,
                countdown > 0 && styles.sendOtpBtnDisabled
              ]}
              onPress={handleSendOtp}
              disabled={countdown > 0}
              activeOpacity={0.8}
            >
              <Ionicons 
                name={otpDispatched ? "refresh-outline" : "send-outline"} 
                size={16} 
                color={countdown > 0 ? "#94A3B8" : "#FFFFFF"} 
              />
              <Text style={[
                styles.sendOtpText,
                countdown > 0 && styles.sendOtpTextDisabled
              ]}>
                {countdown > 0 
                  ? `${t('auth.resendIn')} ${formatTimer(countdown)}`
                  : (otpDispatched ? t('auth.resendOtp') : t('auth.sendOtp'))
                }
              </Text>
            </TouchableOpacity>
          </View>

          {/* Simulated SMS/Email Alert Banner */}
          {generatedOtp && (
            <View style={styles.simulatedBanner}>
              <Ionicons name="notifications-outline" size={18} color="#D97706" />
              <View style={{ flex: 1 }}>
                <Text style={styles.simulatedBannerTitle}>Simulated Security Dispatch</Text>
                <Text style={styles.simulatedBannerText}>
                  1-Time OTP: <Text style={styles.otpHighlight}>{generatedOtp}</Text>
                </Text>
              </View>
              <TouchableOpacity 
                style={styles.autofillPill}
                onPress={() => setEnteredOtp(generatedOtp)}
              >
                <Text style={styles.autofillPillText}>Auto-fill</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* STEP 2: Enter OTP & Set New Password */}
        <View style={[styles.stepCard, !otpDispatched && styles.stepCardDisabled]}>
          <View style={styles.stepHeader}>
            <View style={[styles.stepBadge, { backgroundColor: '#FEF3C7' }]}>
              <Text style={[styles.stepBadgeText, { color: '#D97706' }]}>STEP 2</Text>
            </View>
            <Text style={styles.stepTitle}>Enter OTP & Set Password</Text>
          </View>

          {/* 6-Digit OTP */}
          <Text style={styles.fieldLabel}>{t('auth.otpLabel')}</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="shield-checkmark-outline" size={18} color="#64748B" style={styles.inputIcon} />
            <TextInput
              style={[styles.textInput, styles.otpInput]}
              placeholder="6-Digit OTP (e.g. 482910)"
              placeholderTextColor="#94A3B8"
              keyboardType="number-pad"
              maxLength={6}
              value={enteredOtp}
              onChangeText={setEnteredOtp}
              editable={otpDispatched}
            />
          </View>

          {/* New Password */}
          <Text style={[styles.fieldLabel, { marginTop: 14 }]}>{t('auth.newPasswordLabel')}</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed-outline" size={18} color="#64748B" style={styles.inputIcon} />
            <TextInput
              style={styles.textInput}
              placeholder={t('auth.newPasswordPlaceholder')}
              placeholderTextColor="#94A3B8"
              secureTextEntry={!showPassword}
              value={newPassword}
              onChangeText={setNewPassword}
              editable={otpDispatched}
            />
            <TouchableOpacity 
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeBtn}
            >
              <Ionicons 
                name={showPassword ? 'eye-off-outline' : 'eye-outline'} 
                size={18} 
                color="#64748B" 
              />
            </TouchableOpacity>
          </View>

          {/* Confirm Password */}
          <Text style={[styles.fieldLabel, { marginTop: 14 }]}>{t('auth.confirmPasswordLabel')}</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed-outline" size={18} color="#64748B" style={styles.inputIcon} />
            <TextInput
              style={styles.textInput}
              placeholder={t('auth.confirmPasswordPlaceholder')}
              placeholderTextColor="#94A3B8"
              secureTextEntry={!showConfirmPassword}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              editable={otpDispatched}
            />
            <TouchableOpacity 
              onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              style={styles.eyeBtn}
            >
              <Ionicons 
                name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'} 
                size={18} 
                color="#64748B" 
              />
            </TouchableOpacity>
          </View>

          {/* Reset Action Button */}
          <TouchableOpacity 
            style={[
              styles.resetBtn,
              (!otpDispatched || enteredOtp.length !== 6 || newPassword.length < 6) && styles.resetBtnDisabled
            ]}
            onPress={handleVerifyAndReset}
            disabled={!otpDispatched || enteredOtp.length !== 6 || newPassword.length < 6}
            activeOpacity={0.8}
          >
            <Ionicons name="checkmark-done-circle-outline" size={20} color="#FFFFFF" />
            <Text style={styles.resetBtnText}>{t('auth.verifyAndReset')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Custom Confirmation / Alert Dialog */}
      <CustomConfirmModal 
        visible={alertConfig.visible}
        title={alertConfig.title}
        message={alertConfig.message}
        confirmText="OK"
        type={alertConfig.type}
        showCancel={false}
        onConfirm={alertConfig.onConfirm}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 45,
    paddingBottom: 40,
  },
  topNavRow: {
    marginBottom: 16,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  backText: {
    color: '#0F172A',
    fontSize: 12,
    fontWeight: '700',
  },
  headerBox: {
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 6,
  },
  keyIconCircle: {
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
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0.3,
  },
  subtitle: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 4,
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 16,
  },
  stepCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  stepCardDisabled: {
    opacity: 0.55,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  stepBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  stepBadgeText: {
    color: '#D97706',
    fontSize: 10,
    fontWeight: '800',
  },
  stepTitle: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '800',
  },
  fieldLabel: {
    color: '#334155',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    paddingHorizontal: 12,
    height: 48,
  },
  inputIcon: {
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    color: '#0F172A',
    fontSize: 14,
    height: '100%',
  },
  otpInput: {
    letterSpacing: 2,
    fontWeight: '800',
  },
  eyeBtn: {
    padding: 6,
  },
  otpActionRow: {
    marginTop: 12,
  },
  sendOtpBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D97706',
    borderRadius: 8,
    height: 42,
    gap: 6,
  },
  sendOtpBtnDisabled: {
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  sendOtpText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  sendOtpTextDisabled: {
    color: '#94A3B8',
  },
  simulatedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FDE68A',
    padding: 10,
    marginTop: 12,
    gap: 10,
  },
  simulatedBannerTitle: {
    color: '#D97706',
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  simulatedBannerText: {
    color: '#475569',
    fontSize: 12,
    marginTop: 1,
  },
  otpHighlight: {
    color: '#D97706',
    fontWeight: '900',
    fontSize: 14,
    letterSpacing: 1,
  },
  autofillPill: {
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#FDE68A',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  autofillPillText: {
    color: '#B45309',
    fontSize: 11,
    fontWeight: '700',
  },
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#059669',
    borderRadius: 10,
    height: 48,
    marginTop: 18,
    gap: 8,
  },
  resetBtnDisabled: {
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    opacity: 0.6,
  },
  resetBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
  },
});
