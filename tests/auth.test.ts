import { useAppStore } from '../src/store';

describe('Owner Authentication & Password Recovery', () => {
  beforeEach(() => {
    // Reset to initial store state
    useAppStore.setState({
      isAuthenticated: false,
      isGuestTeaser: true,
      user: null
    });
  });

  test('loginWithEmail authenticates equipment owner with valid email and password', () => {
    const store = useAppStore.getState();
    const result = store.loginWithEmail('owner.test@apexmachinery.com', 'rigrSecure2026');

    expect(result).toBe(true);
    const updatedState = useAppStore.getState();
    expect(updatedState.isAuthenticated).toBe(true);
    expect(updatedState.isGuestTeaser).toBe(false);
    expect(updatedState.user?.email).toBe('owner.test@apexmachinery.com');
    expect(updatedState.user?.role).toBe('owner');
  });

  test('loginWithEmail rejects empty email or short passwords', () => {
    const store = useAppStore.getState();
    
    // Empty email
    const res1 = store.loginWithEmail('', 'validPassword');
    expect(res1).toBe(false);

    // Short password (< 4 chars)
    const res2 = store.loginWithEmail('owner@rigr.in', '12');
    expect(res2).toBe(false);

    expect(useAppStore.getState().isAuthenticated).toBe(false);
  });

  test('loginWithGoogle logs in verified owner with Google enterprise profile', () => {
    const store = useAppStore.getState();
    store.loginWithGoogle();

    const updatedState = useAppStore.getState();
    expect(updatedState.isAuthenticated).toBe(true);
    expect(updatedState.isGuestTeaser).toBe(false);
    expect(updatedState.user?.email).toBe('owner.google@rigr-fleet.in');
    expect(updatedState.user?.kycStatus).toBe('verified');
  });

  test('resetPasswordWithOtp validates 6-digit OTP and updates owner credentials', () => {
    const store = useAppStore.getState();
    store.loginWithEmail('owner.reset@rigr.in', 'oldPassword123');

    // Valid 6-digit OTP and new password (>= 6 chars)
    const success = store.resetPasswordWithOtp('owner.reset@rigr.in', '482910', 'newFleetPassword2026');
    expect(success).toBe(true);
    expect(useAppStore.getState().user?.email).toBe('owner.reset@rigr.in');

    // Invalid OTP (< 6 digits)
    const failOtp = store.resetPasswordWithOtp('owner.reset@rigr.in', '123', 'newFleetPassword2026');
    expect(failOtp).toBe(false);

    // Invalid new password (< 6 chars)
    const failPw = store.resetPasswordWithOtp('owner.reset@rigr.in', '482910', '123');
    expect(failPw).toBe(false);
  });
});
