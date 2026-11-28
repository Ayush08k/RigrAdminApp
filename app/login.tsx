import React, { useState } from 'react';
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
import { LiquidFlowAnimation } from '@/src/components/LiquidFlowAnimation';
import { CustomConfirmModal } from '@/src/components/CustomConfirmModal';

export default function LoginScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const { loginWithEmail, loginWithGoogle, continueAsGuest, language, setLanguage } = useAppStore();

  const [email, setEmail] = useState('rajesh.owner@apexheavylift.com');
  const [password, setPassword] = useState('pass123');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showErrorModal, setShowErrorModal] = useState(false);

  const handleEmailLogin = () => {
    if (!email.trim()) {
      setErrorMessage('Please enter your registered equipment owner email address.');
      setShowErrorModal(true);
      return;
    }

    if (!password || password.length < 4) {
      setErrorMessage('Password must be at least 4 characters long.');
      setShowErrorModal(true);
      return;
    }

    const success = loginWithEmail(email.trim().toLowerCase(), password);
    if (success) {
      router.replace('/(tabs)');
    } else {
      setErrorMessage('Invalid credentials. Please verify your email and password.');
      setShowErrorModal(true);
    }
  };

  const handleGoogleLogin = () => {
    loginWithGoogle();
    router.replace('/(tabs)');
  };

  const handleGuestTeaser = () => {
    continueAsGuest();
    router.replace('/teaser');
  };

  const toggleLanguage = () => {
    const nextLang = language === 'en' ? 'hi' : 'en';
    setLanguage(nextLang);
    i18n.changeLanguage(nextLang);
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
        {/* Top Mini Header with Brand & Language Toggle */}
        <View style={styles.topNavRow}>
          <View style={styles.brandBadge}>
            <Text style={styles.brandText}>RIGR</Text>
            <View style={styles.proTag}>
              <Text style={styles.proTagText}>OWNER</Text>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.langBtn} 
            onPress={toggleLanguage}
            activeOpacity={0.7}
          >
            <Ionicons name="language" size={13} color="#F59E0B" />
            <Text style={styles.langText}>{language === 'en' ? 'हिंदी' : 'EN'}</Text>
          </TouchableOpacity>
        </View>

        {/* Dynamic Hydraulic Animation */}
        <LiquidFlowAnimation 
          height={56} 
          variant="amber" 
          label="Secure Machinery Auth Gateway" 
          pressureBar={210} 
        />

        {/* Heading Card */}
        <View style={styles.headerBox}>
          <Text style={styles.title}>{t('auth.loginTitle')}</Text>
          <Text style={styles.subtitle}>{t('auth.loginSubtitle')}</Text>
        </View>

        {/* Login Form Card */}
        <View style={styles.formCard}>
          {/* Email Input */}
          <Text style={styles.fieldLabel}>{t('auth.emailLabel')}</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="mail-outline" size={18} color="#94A3B8" style={styles.inputIcon} />
            <TextInput
              style={styles.textInput}
              placeholder={t('auth.emailPlaceholder')}
              placeholderTextColor="#64748B"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          {/* Password Input */}
          <View style={styles.passwordLabelRow}>
            <Text style={styles.fieldLabel}>{t('auth.passwordLabel')}</Text>
            <TouchableOpacity 
              onPress={() => router.push('/forgot-password')}
              activeOpacity={0.7}
            >
              <Text style={styles.forgotLink}>{t('auth.forgotPassword')}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed-outline" size={18} color="#94A3B8" style={styles.inputIcon} />
            <TextInput
              style={styles.textInput}
              placeholder={t('auth.passwordPlaceholder')}
              placeholderTextColor="#64748B"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity 
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeBtn}
            >
              <Ionicons 
                name={showPassword ? 'eye-off-outline' : 'eye-outline'} 
                size={18} 
                color="#94A3B8" 
              />
            </TouchableOpacity>
          </View>

          {/* Quick autofill helper hint */}
          <TouchableOpacity 
            style={styles.demoFillBox}
            onPress={() => {
              setEmail('rajesh.owner@apexheavylift.com');
              setPassword('pass123');
            }}
          >
            <Ionicons name="flash-outline" size={12} color="#F59E0B" />
            <Text style={styles.demoFillText}>Fill Verified Fleet Owner Demo Credentials</Text>
          </TouchableOpacity>

          {/* Sign In Button */}
          <TouchableOpacity 
            style={styles.loginBtn}
            onPress={handleEmailLogin}
            activeOpacity={0.8}
          >
            <Ionicons name="log-in-outline" size={18} color="#0F172A" />
            <Text style={styles.loginBtnText}>{t('auth.loginBtn')}</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>{t('auth.orContinueWith')}</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Google Sign In Button */}
          <TouchableOpacity 
            style={styles.googleBtn}
            onPress={handleGoogleLogin}
            activeOpacity={0.8}
          >
            <Ionicons name="logo-google" size={18} color="#EA4335" />
            <Text style={styles.googleBtnText}>{t('auth.googleLogin')}</Text>
          </TouchableOpacity>
        </View>

        {/* Guest Teaser Link */}
        <TouchableOpacity 
          style={styles.guestLinkBox}
          onPress={handleGuestTeaser}
          activeOpacity={0.7}
        >
          <Text style={styles.guestLinkText}>{t('auth.guestTeaserLink')}</Text>
          <Ionicons name="arrow-forward" size={14} color="#38BDF8" />
        </TouchableOpacity>
      </ScrollView>

      {/* Error Confirmation Dialog */}
      <CustomConfirmModal 
        visible={showErrorModal}
        title="Sign In Error"
        message={errorMessage}
        confirmText="Try Again"
        type="warning"
        showCancel={false}
        onConfirm={() => setShowErrorModal(false)}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
    backgroundColor: '#0B0F19',
  },
  container: {
    flex: 1,
    backgroundColor: '#0B0F19',
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 45,
    paddingBottom: 35,
  },
  topNavRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  brandBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#334155',
    gap: 6,
  },
  brandText: {
    color: '#F59E0B',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1,
  },
  proTag: {
    backgroundColor: '#F59E0B25',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 4,
  },
  proTagText: {
    color: '#FDE68A',
    fontSize: 9,
    fontWeight: '800',
  },
  langBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#334155',
    gap: 5,
  },
  langText: {
    color: '#F8FAFC',
    fontSize: 11,
    fontWeight: '700',
  },
  headerBox: {
    marginBottom: 18,
    marginTop: 6,
  },
  title: {
    color: '#F8FAFC',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 0.3,
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },
  formCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 20,
  },
  fieldLabel: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
  },
  passwordLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
    marginBottom: 6,
  },
  forgotLink: {
    color: '#F59E0B',
    fontSize: 12,
    fontWeight: '700',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#334155',
    paddingHorizontal: 12,
    height: 48,
  },
  inputIcon: {
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    color: '#F8FAFC',
    fontSize: 14,
    height: '100%',
  },
  eyeBtn: {
    padding: 6,
  },
  demoFillBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F59E0B15',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginTop: 12,
    gap: 6,
    borderWidth: 1,
    borderColor: '#F59E0B30',
  },
  demoFillText: {
    color: '#FDE68A',
    fontSize: 11,
    fontWeight: '600',
  },
  loginBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F59E0B',
    borderRadius: 10,
    height: 48,
    marginTop: 20,
    gap: 8,
  },
  loginBtnText: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0.3,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 18,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#334155',
  },
  dividerText: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '800',
    marginHorizontal: 10,
    letterSpacing: 0.8,
  },
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0F172A',
    borderRadius: 10,
    height: 48,
    borderWidth: 1,
    borderColor: '#475569',
    gap: 10,
  },
  googleBtnText: {
    color: '#F8FAFC',
    fontSize: 13,
    fontWeight: '700',
  },
  guestLinkBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 8,
  },
  guestLinkText: {
    color: '#38BDF8',
    fontSize: 13,
    fontWeight: '700',
  },
});
