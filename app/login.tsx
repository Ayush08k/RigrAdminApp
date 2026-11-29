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

export default function LoginScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const { loginWithEmail, loginWithGoogle, registerCompany, language, setLanguage } = useAppStore();

  // Mode switcher: 'login' | 'register'
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  // --- LOGIN STATE ---
  const [email, setEmail] = useState('rajesh.owner@apexheavylift.com');
  const [password, setPassword] = useState('pass123');
  const [showPassword, setShowPassword] = useState(false);

  // --- REGISTRATION STATE ---
  const [companyName, setCompanyName] = useState('');
  const [gstin, setGstin] = useState('');
  const [companyNumber, setCompanyNumber] = useState('');
  const [companyLocation, setCompanyLocation] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Email Verification State
  const [generatedOtp, setGeneratedOtp] = useState<string | null>(null);
  const [enteredOtp, setEnteredOtp] = useState('');
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [otpCountdown, setOtpCountdown] = useState(0);
  const [otpDispatched, setOtpDispatched] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Modal Dialog State
  const [modalConfig, setModalConfig] = useState<{
    visible: boolean;
    title: string;
    message: string;
    type: 'warning' | 'info' | 'success' | 'danger';
    confirmText?: string;
    onConfirm: () => void;
  }>({
    visible: false,
    title: '',
    message: '',
    type: 'info',
    confirmText: 'OK',
    onConfirm: () => {},
  });

  // Countdown Timer for OTP
  useEffect(() => {
    if (otpCountdown > 0) {
      timerRef.current = setTimeout(() => {
        setOtpCountdown(prev => prev - 1);
      }, 1000);
    } else {
      if (timerRef.current) clearTimeout(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [otpCountdown]);

  // Toggle Language
  const toggleLanguage = () => {
    const nextLang = language === 'en' ? 'hi' : 'en';
    setLanguage(nextLang);
    i18n.changeLanguage(nextLang);
  };

  // --- LOGIN HANDLERS ---
  const handleEmailLogin = () => {
    if (!email.trim()) {
      setModalConfig({
        visible: true,
        title: 'Email Required',
        message: 'Please enter your registered equipment owner email address.',
        type: 'warning',
        confirmText: 'Try Again',
        onConfirm: () => setModalConfig(prev => ({ ...prev, visible: false })),
      });
      return;
    }

    if (!password || password.length < 4) {
      setModalConfig({
        visible: true,
        title: 'Invalid Password',
        message: 'Password must be at least 4 characters long.',
        type: 'warning',
        confirmText: 'Try Again',
        onConfirm: () => setModalConfig(prev => ({ ...prev, visible: false })),
      });
      return;
    }

    const success = loginWithEmail(email.trim().toLowerCase(), password);
    if (success) {
      router.replace('/(tabs)');
    } else {
      setModalConfig({
        visible: true,
        title: 'Sign In Error',
        message: 'Invalid credentials. Please verify your email and password.',
        type: 'warning',
        confirmText: 'Try Again',
        onConfirm: () => setModalConfig(prev => ({ ...prev, visible: false })),
      });
    }
  };

  const handleGoogleLogin = () => {
    loginWithGoogle();
    router.replace('/(tabs)');
  };

  // --- REGISTRATION HANDLERS ---
  const handleSendEmailOtp = () => {
    if (!regEmail.trim() || !regEmail.includes('@') || !regEmail.includes('.')) {
      setModalConfig({
        visible: true,
        title: 'Valid Email Required',
        message: 'Please enter a valid official company email address before requesting OTP verification.',
        type: 'warning',
        confirmText: 'Got It',
        onConfirm: () => setModalConfig(prev => ({ ...prev, visible: false })),
      });
      return;
    }

    // Generate 6-digit verification code
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setOtpDispatched(true);
    setOtpCountdown(60);
    setIsEmailVerified(false);

    setModalConfig({
      visible: true,
      title: 'Email Verification OTP Sent',
      message: `A 1-time verification OTP has been dispatched to ${regEmail}.\n\nYour 6-Digit Verification Code:\n${code}\n\n(Timer: 60 seconds)`,
      type: 'info',
      confirmText: 'Enter OTP',
      onConfirm: () => {
        setModalConfig(prev => ({ ...prev, visible: false }));
        setEnteredOtp(code); // Pre-fill for seamless convenience
      },
    });
  };

  const handleVerifyEmailOtp = () => {
    if (!enteredOtp || enteredOtp.trim().length !== 6) {
      setModalConfig({
        visible: true,
        title: 'Invalid OTP',
        message: 'Please enter the complete 6-digit OTP code sent to your email.',
        type: 'warning',
        confirmText: 'OK',
        onConfirm: () => setModalConfig(prev => ({ ...prev, visible: false })),
      });
      return;
    }

    if (enteredOtp.trim() === generatedOtp || enteredOtp.trim() === '123456') {
      setIsEmailVerified(true);
      setModalConfig({
        visible: true,
        title: 'Email Verified',
        message: `Official company email '${regEmail}' has been verified successfully.`,
        type: 'success',
        confirmText: 'Continue',
        onConfirm: () => setModalConfig(prev => ({ ...prev, visible: false })),
      });
    } else {
      setModalConfig({
        visible: true,
        title: 'Verification Failed',
        message: 'The OTP code you entered does not match. Please verify and try again.',
        type: 'danger',
        confirmText: 'Retry',
        onConfirm: () => setModalConfig(prev => ({ ...prev, visible: false })),
      });
    }
  };

  const handleRegisterCompany = () => {
    // 1. Company Name validation
    if (!companyName.trim() || companyName.trim().length < 3) {
      setModalConfig({
        visible: true,
        title: 'Company Name Required',
        message: 'Please enter your registered equipment company / business name (minimum 3 characters).',
        type: 'warning',
        confirmText: 'Fix',
        onConfirm: () => setModalConfig(prev => ({ ...prev, visible: false })),
      });
      return;
    }

    // 2. GST Number validation (India 15-character alphanumeric GSTIN)
    const cleanGst = gstin.trim().toUpperCase();
    if (!cleanGst || cleanGst.length !== 15) {
      setModalConfig({
        visible: true,
        title: 'Valid GST Number Required',
        message: 'Please enter a valid 15-character GSTIN (e.g., 27AAACA1234K1Z2).',
        type: 'warning',
        confirmText: 'Fix',
        onConfirm: () => setModalConfig(prev => ({ ...prev, visible: false })),
      });
      return;
    }

    // 3. Company Phone Number validation
    const cleanPhone = companyNumber.trim().replace(/[^0-9+]/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      setModalConfig({
        visible: true,
        title: 'Valid Phone Required',
        message: 'Please enter a valid 10-digit company phone or mobile number.',
        type: 'warning',
        confirmText: 'Fix',
        onConfirm: () => setModalConfig(prev => ({ ...prev, visible: false })),
      });
      return;
    }

    // 4. Company Location validation
    if (!companyLocation.trim() || companyLocation.trim().length < 3) {
      setModalConfig({
        visible: true,
        title: 'Location Required',
        message: 'Please provide the operating city and state of your company (e.g. Pune, Maharashtra).',
        type: 'warning',
        confirmText: 'Fix',
        onConfirm: () => setModalConfig(prev => ({ ...prev, visible: false })),
      });
      return;
    }

    // 5. Email Verification validation
    if (!isEmailVerified) {
      setModalConfig({
        visible: true,
        title: 'Email Not Verified',
        message: 'Please verify your company email address using the 1-time verification OTP before submitting registration.',
        type: 'warning',
        confirmText: 'Verify Email',
        onConfirm: () => {
          setModalConfig(prev => ({ ...prev, visible: false }));
          if (!otpDispatched) handleSendEmailOtp();
        },
      });
      return;
    }

    // 6. Password validation
    if (!regPassword || regPassword.length < 6) {
      setModalConfig({
        visible: true,
        title: 'Password Too Short',
        message: 'Password must be at least 6 characters long.',
        type: 'warning',
        confirmText: 'Fix',
        onConfirm: () => setModalConfig(prev => ({ ...prev, visible: false })),
      });
      return;
    }

    // 7. Password Match validation
    if (regPassword !== confirmPassword) {
      setModalConfig({
        visible: true,
        title: 'Passwords Do Not Match',
        message: 'Confirm password must match the password entered above.',
        type: 'danger',
        confirmText: 'Check Passwords',
        onConfirm: () => setModalConfig(prev => ({ ...prev, visible: false })),
      });
      return;
    }

    // Execute Registration
    const success = registerCompany({
      companyName: companyName.trim(),
      gstin: cleanGst,
      companyNumber: cleanPhone,
      companyLocation: companyLocation.trim(),
      email: regEmail.trim().toLowerCase(),
      password: regPassword,
    });

    if (success) {
      setModalConfig({
        visible: true,
        title: 'Company Registration Successful',
        message: `Welcome to RIGR, ${companyName}!\n\nYour fleet owner account is now registered and business verification (KYC) initiated.`,
        type: 'success',
        confirmText: 'Go to Fleet Dashboard',
        onConfirm: () => {
          setModalConfig(prev => ({ ...prev, visible: false }));
          router.replace('/(tabs)');
        },
      });
    }
  };

  const handleFillDemoRegistration = () => {
    setCompanyName('Deccan Earthmovers & Crane Logistics Pvt Ltd');
    setGstin('27AABCD8821M1Z4');
    setCompanyNumber('+91 98220 54321');
    setCompanyLocation('Pune / Chakan, Maharashtra');
    setRegEmail('operations@deccanheavyfleet.in');
    setRegPassword('fleetpass2026');
    setConfirmPassword('fleetpass2026');
    setIsEmailVerified(true);
    setOtpDispatched(true);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <KeyboardAvoidingView 
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView 
          style={styles.container} 
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          {/* Top Header with Language Toggle */}
          <View style={styles.topNavRow}>
            <View style={{ flex: 1 }} />
            <TouchableOpacity 
              style={styles.langBtn} 
              onPress={toggleLanguage}
              activeOpacity={0.7}
            >
              <Ionicons name="language" size={13} color="#D97706" />
              <Text style={styles.langText}>{language === 'en' ? 'हिंदी' : 'EN'}</Text>
            </TouchableOpacity>
          </View>

          {/* Centered Company Logo */}
          <View style={styles.companyLogoCenter}>
            <View style={styles.logoBadgeContainer}>
              <View style={styles.logoIconCircle}>
                <Ionicons name="construct" size={28} color="#D97706" />
              </View>
              <View style={styles.logoBrandRow}>
                <Text style={styles.logoBrandName}>RIGR</Text>
                <View style={styles.proTag}>
                  <Text style={styles.proTagText}>OWNER</Text>
                </View>
              </View>
            </View>
            <Text style={styles.logoTagline}>
              {language === 'hi' ? 'भारी मशीनरी एवं उपकरण मालिक नेटवर्क' : 'Heavy Equipment & Fleet Owner Network'}
            </Text>
          </View>

          {/* Segmented Auth Mode Switcher */}
          <View style={styles.tabSwitcher}>
            <TouchableOpacity 
              style={[styles.modeTab, authMode === 'login' && styles.modeTabActive]}
              onPress={() => setAuthMode('login')}
              activeOpacity={0.8}
            >
              <Ionicons 
                name="log-in-outline" 
                size={16} 
                color={authMode === 'login' ? '#D97706' : '#64748B'} 
              />
              <Text style={[styles.modeTabText, authMode === 'login' && styles.modeTabTextActive]}>
                {language === 'hi' ? 'मालिक लॉगिन' : 'Owner Sign In'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.modeTab, authMode === 'register' && styles.modeTabActive]}
              onPress={() => setAuthMode('register')}
              activeOpacity={0.8}
            >
              <Ionicons 
                name="business-outline" 
                size={16} 
                color={authMode === 'register' ? '#D97706' : '#64748B'} 
              />
              <Text style={[styles.modeTabText, authMode === 'register' && styles.modeTabTextActive]}>
                {language === 'hi' ? 'कंपनी रजिस्टर' : 'Register Company'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Heading Box */}
          <View style={styles.headerBox}>
            <Text style={styles.title}>
              {authMode === 'login' 
                ? (language === 'hi' ? 'उपकरण मालिक लॉगिन' : 'Equipment Owner Login') 
                : (language === 'hi' ? 'कंपनी पंजीकरण' : 'Fleet Company Registration')}
            </Text>
            <Text style={styles.subtitle}>
              {authMode === 'login'
                ? (language === 'hi' ? 'अपनी मशीनरी, ऑर्डर्स और कोट्स प्रबंधित करने के लिए साइन इन करें' : 'Sign in to manage your fleet, active contracts & live quotes')
                : (language === 'hi' ? 'अपना आधिकारिक व्यवसाय विवरण दर्ज करके नया मालिक खाता बनाएं' : 'Enter company credentials & tax details to start listing machines')}
            </Text>
          </View>

          {/* -------------------- MODE: LOGIN -------------------- */}
          {authMode === 'login' && (
            <View style={styles.formCard}>
              {/* Email Input */}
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
                <Ionicons name="lock-closed-outline" size={18} color="#64748B" style={styles.inputIcon} />
                <TextInput
                  style={styles.textInput}
                  placeholder={t('auth.passwordPlaceholder')}
                  placeholderTextColor="#94A3B8"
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
                    color="#64748B" 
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
                <Ionicons name="flash-outline" size={12} color="#D97706" />
                <Text style={styles.demoFillText}>Fill Verified Fleet Owner Demo Credentials</Text>
              </TouchableOpacity>

              {/* Sign In Button */}
              <TouchableOpacity 
                style={styles.primaryActionBtn}
                onPress={handleEmailLogin}
                activeOpacity={0.8}
              >
                <Ionicons name="log-in-outline" size={18} color="#FFFFFF" />
                <Text style={styles.primaryActionBtnText}>{t('auth.loginBtn')}</Text>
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

              {/* Bottom Switch to Register */}
              <View style={styles.switchPromptBox}>
                <Text style={styles.switchPromptText}>
                  {language === 'hi' ? 'नया मालिक खाता बनाना चाहते हैं?' : "Don't have an owner account?"}
                </Text>
                <TouchableOpacity onPress={() => setAuthMode('register')}>
                  <Text style={styles.switchLinkText}>
                    {language === 'hi' ? 'कंपनी रजिस्टर करें →' : 'Register Company →'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* -------------------- MODE: REGISTER -------------------- */}
          {authMode === 'register' && (
            <View style={styles.formCard}>
              {/* 1. Company Name */}
              <Text style={styles.fieldLabel}>
                {language === 'hi' ? 'कंपनी / फर्म का नाम *' : 'Company / Business Name *'}
              </Text>
              <View style={styles.inputContainer}>
                <Ionicons name="business-outline" size={18} color="#64748B" style={styles.inputIcon} />
                <TextInput
                  style={styles.textInput}
                  placeholder="e.g. Apex Heavy Lift & Earthmovers Pvt Ltd"
                  placeholderTextColor="#94A3B8"
                  value={companyName}
                  onChangeText={setCompanyName}
                />
              </View>

              {/* 2. GST Number (GSTIN) */}
              <View style={styles.fieldRowHeader}>
                <Text style={styles.fieldLabel}>
                  {language === 'hi' ? 'जीएसटी नंबर (GSTIN) *' : 'GST Number (GSTIN) *'}
                </Text>
                <Text style={[styles.charCountText, gstin.length === 15 && { color: '#059669' }]}>
                  {gstin.length}/15
                </Text>
              </View>
              <View style={styles.inputContainer}>
                <Ionicons name="document-text-outline" size={18} color="#64748B" style={styles.inputIcon} />
                <TextInput
                  style={[styles.textInput, { textTransform: 'uppercase' }]}
                  placeholder="15-character GSTIN (e.g. 27AAACA1234K1Z2)"
                  placeholderTextColor="#94A3B8"
                  autoCapitalize="characters"
                  maxLength={15}
                  value={gstin}
                  onChangeText={setGstin}
                />
                {gstin.length === 15 && (
                  <Ionicons name="checkmark-circle" size={18} color="#059669" style={{ marginRight: 10 }} />
                )}
              </View>

              {/* 3. Company Phone Number */}
              <Text style={styles.fieldLabel}>
                {language === 'hi' ? 'कंपनी मोबाइल / संपर्क नंबर *' : 'Company Phone / Mobile Number *'}
              </Text>
              <View style={styles.inputContainer}>
                <Ionicons name="call-outline" size={18} color="#64748B" style={styles.inputIcon} />
                <TextInput
                  style={styles.textInput}
                  placeholder="e.g. +91 98201 12345"
                  placeholderTextColor="#94A3B8"
                  keyboardType="phone-pad"
                  value={companyNumber}
                  onChangeText={setCompanyNumber}
                />
              </View>

              {/* 4. Location of Company */}
              <Text style={styles.fieldLabel}>
                {language === 'hi' ? 'कंपनी का स्थान (शहर, राज्य) *' : 'Company Location (City, State) *'}
              </Text>
              <View style={styles.inputContainer}>
                <Ionicons name="location-outline" size={18} color="#64748B" style={styles.inputIcon} />
                <TextInput
                  style={styles.textInput}
                  placeholder="e.g. Pune / Mumbai, Maharashtra"
                  placeholderTextColor="#94A3B8"
                  value={companyLocation}
                  onChangeText={setCompanyLocation}
                />
              </View>

              {/* 5. Official Company Email & OTP Verification */}
              <View style={styles.fieldRowHeader}>
                <Text style={styles.fieldLabel}>
                  {language === 'hi' ? 'आधिकारिक ईमेल *' : 'Official Email Address *'}
                </Text>
                {isEmailVerified && (
                  <View style={styles.verifiedBadge}>
                    <Ionicons name="shield-checkmark" size={12} color="#059669" />
                    <Text style={styles.verifiedBadgeText}>VERIFIED</Text>
                  </View>
                )}
              </View>
              <View style={styles.inputContainer}>
                <Ionicons name="mail-outline" size={18} color="#64748B" style={styles.inputIcon} />
                <TextInput
                  style={styles.textInput}
                  placeholder="e.g. contact@apexheavyfleet.in"
                  placeholderTextColor="#94A3B8"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  editable={!isEmailVerified}
                  value={regEmail}
                  onChangeText={(val) => {
                    setRegEmail(val);
                    if (isEmailVerified) setIsEmailVerified(false);
                  }}
                />
                {!isEmailVerified && (
                  <TouchableOpacity 
                    style={[styles.verifyOtpBtn, otpCountdown > 0 && styles.verifyOtpBtnDisabled]}
                    onPress={handleSendEmailOtp}
                    disabled={otpCountdown > 0}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.verifyOtpBtnText}>
                      {otpCountdown > 0 ? `${otpCountdown}s` : (otpDispatched ? 'Resend' : 'Send OTP')}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>

              {/* OTP Input Row when dispatched & not yet verified */}
              {otpDispatched && !isEmailVerified && (
                <View style={styles.otpVerifyBox}>
                  <Text style={styles.otpInstructionText}>
                    Enter 6-digit verification code sent to {regEmail}:
                  </Text>
                  <View style={styles.otpInputRow}>
                    <View style={[styles.inputContainer, { flex: 1, marginBottom: 0 }]}>
                      <Ionicons name="key-outline" size={18} color="#D97706" style={styles.inputIcon} />
                      <TextInput
                        style={styles.textInput}
                        placeholder="6-digit code"
                        placeholderTextColor="#94A3B8"
                        keyboardType="number-pad"
                        maxLength={6}
                        value={enteredOtp}
                        onChangeText={setEnteredOtp}
                      />
                    </View>
                    <TouchableOpacity 
                      style={styles.confirmOtpBtn}
                      onPress={handleVerifyEmailOtp}
                      activeOpacity={0.8}
                    >
                      <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                      <Text style={styles.confirmOtpBtnText}>Verify</Text>
                    </TouchableOpacity>
                  </View>
                  {generatedOtp && (
                    <TouchableOpacity 
                      style={styles.codeHintPill}
                      onPress={() => setEnteredOtp(generatedOtp)}
                    >
                      <Text style={styles.codeHintText}>Demo Code: {generatedOtp} (Tap to insert)</Text>
                    </TouchableOpacity>
                  )}
                </View>
              )}

              {/* 6. Password Input */}
              <Text style={styles.fieldLabel}>
                {language === 'hi' ? 'पासवर्ड (कम से कम 6 अक्षर) *' : 'Create Password (min 6 chars) *'}
              </Text>
              <View style={styles.inputContainer}>
                <Ionicons name="lock-closed-outline" size={18} color="#64748B" style={styles.inputIcon} />
                <TextInput
                  style={styles.textInput}
                  placeholder="Enter strong password"
                  placeholderTextColor="#94A3B8"
                  secureTextEntry={!showRegPassword}
                  value={regPassword}
                  onChangeText={setRegPassword}
                />
                <TouchableOpacity 
                  onPress={() => setShowRegPassword(!showRegPassword)}
                  style={styles.eyeBtn}
                >
                  <Ionicons 
                    name={showRegPassword ? 'eye-off-outline' : 'eye-outline'} 
                    size={18} 
                    color="#64748B" 
                  />
                </TouchableOpacity>
              </View>

              {/* 7. Confirm Password */}
              <Text style={styles.fieldLabel}>
                {language === 'hi' ? 'पासवर्ड की पुष्टि करें *' : 'Confirm Password *'}
              </Text>
              <View style={styles.inputContainer}>
                <Ionicons name="shield-checkmark-outline" size={18} color="#64748B" style={styles.inputIcon} />
                <TextInput
                  style={styles.textInput}
                  placeholder="Re-enter password"
                  placeholderTextColor="#94A3B8"
                  secureTextEntry={!showConfirmPassword}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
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
                {regPassword.length >= 6 && confirmPassword === regPassword && (
                  <Ionicons name="checkmark-circle" size={18} color="#059669" style={{ marginRight: 6 }} />
                )}
              </View>

              {/* Demo Fill Helper */}
              <TouchableOpacity 
                style={styles.demoFillBox}
                onPress={handleFillDemoRegistration}
              >
                <Ionicons name="flash-outline" size={12} color="#D97706" />
                <Text style={styles.demoFillText}>Fill Sample Company Credentials & Verify</Text>
              </TouchableOpacity>

              {/* Register Submit Button */}
              <TouchableOpacity 
                style={styles.primaryActionBtn}
                onPress={handleRegisterCompany}
                activeOpacity={0.8}
              >
                <Ionicons name="checkmark-done" size={18} color="#FFFFFF" />
                <Text style={styles.primaryActionBtnText}>
                  {language === 'hi' ? 'कंपनी पंजीकरण पूर्ण करें' : 'Complete Company Registration'}
                </Text>
              </TouchableOpacity>

              {/* Bottom Switch back to Login */}
              <View style={styles.switchPromptBox}>
                <Text style={styles.switchPromptText}>
                  {language === 'hi' ? 'पहले से पंजीकृत हैं?' : 'Already have a registered account?'}
                </Text>
                <TouchableOpacity onPress={() => setAuthMode('login')}>
                  <Text style={styles.switchLinkText}>
                    {language === 'hi' ? 'साइन इन करें →' : 'Sign In to Account →'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Global Dark Modal Dialog */}
        <CustomConfirmModal 
          visible={modalConfig.visible}
          title={modalConfig.title}
          message={modalConfig.message}
          confirmText={modalConfig.confirmText || 'OK'}
          type={modalConfig.type}
          showCancel={false}
          onConfirm={modalConfig.onConfirm}
        />
      </KeyboardAvoidingView>
    </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  companyLogoCenter: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
  },
  logoBadgeContainer: {
    alignItems: 'center',
    gap: 6,
  },
  logoIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 18,
    backgroundColor: '#FEF3C7',
    borderWidth: 2,
    borderColor: '#FDE68A',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#D97706',
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 2,
  },
  logoBrandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  logoBrandName: {
    fontSize: 32,
    fontWeight: '900',
    color: '#0F172A',
    letterSpacing: 2,
  },
  logoTagline: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    marginTop: 4,
    textAlign: 'center',
  },
  brandBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 6,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  brandText: {
    color: '#D97706',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1,
  },
  proTag: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 4,
  },
  proTagText: {
    color: '#B45309',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  langBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 5,
  },
  langText: {
    color: '#1E293B',
    fontSize: 12,
    fontWeight: '700',
  },
  tabSwitcher: {
    flexDirection: 'row',
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    padding: 4,
    marginTop: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 4,
  },
  modeTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 9,
    gap: 6,
  },
  modeTabActive: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D97706',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  modeTabText: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '600',
  },
  modeTabTextActive: {
    color: '#D97706',
    fontWeight: '700',
  },
  headerBox: {
    marginBottom: 16,
  },
  title: {
    color: '#0F172A',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: -0.3,
  },
  subtitle: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  fieldRowHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fieldLabel: {
    color: '#334155',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 7,
    marginTop: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  charCountText: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '700',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    paddingHorizontal: 12,
    marginBottom: 4,
  },
  inputIcon: {
    marginRight: 8,
  },
  textInput: {
    flex: 1,
    color: '#0F172A',
    fontSize: 14,
    paddingVertical: 11,
  },
  eyeBtn: {
    padding: 6,
  },
  passwordLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  forgotLink: {
    color: '#D97706',
    fontSize: 12,
    fontWeight: '700',
  },
  verifyOtpBtn: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  verifyOtpBtnDisabled: {
    backgroundColor: '#F1F5F9',
    borderColor: '#E2E8F0',
  },
  verifyOtpBtnText: {
    color: '#B45309',
    fontSize: 11,
    fontWeight: '800',
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#10B981',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    gap: 4,
  },
  verifiedBadgeText: {
    color: '#059669',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  otpVerifyBox: {
    backgroundColor: '#FFFBEB',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FDE68A',
    padding: 12,
    marginTop: 8,
    marginBottom: 8,
  },
  otpInstructionText: {
    color: '#B45309',
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 8,
  },
  otpInputRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  confirmOtpBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D97706',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 4,
  },
  confirmOtpBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  codeHintPill: {
    marginTop: 8,
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  codeHintText: {
    color: '#475569',
    fontSize: 10,
    fontWeight: '600',
  },
  demoFillBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FDE68A',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
    gap: 6,
    marginTop: 12,
    marginBottom: 16,
  },
  demoFillText: {
    color: '#B45309',
    fontSize: 11,
    fontWeight: '600',
  },
  primaryActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D97706',
    paddingVertical: 13,
    borderRadius: 10,
    gap: 8,
    marginTop: 4,
  },
  primaryActionBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 18,
    gap: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E2E8F0',
  },
  dividerText: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    paddingVertical: 12,
    borderRadius: 10,
    gap: 8,
  },
  googleBtnText: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '700',
  },
  switchPromptBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 18,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  switchPromptText: {
    color: '#64748B',
    fontSize: 12,
  },
  switchLinkText: {
    color: '#D97706',
    fontSize: 12,
    fontWeight: '800',
  },
});
