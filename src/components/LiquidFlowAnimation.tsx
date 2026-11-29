import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
  interpolate,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

interface LiquidFlowProps {
  height?: number;
  label?: string;
  pressureBar?: number;
  variant?: 'amber' | 'cyan' | 'emerald' | 'orange';
}

export const LiquidFlowAnimation: React.FC<LiquidFlowProps> = ({
  height = 80,
  label = 'Hydraulic Fluid Flow System',
  pressureBar = 210,
  variant = 'amber',
}) => {
  // Shared values for wave translation and shape morphing
  const waveOffset1 = useSharedValue(0);
  const waveOffset2 = useSharedValue(0);
  const fluidPulse = useSharedValue(1);
  const dropletY1 = useSharedValue(0);
  const dropletY2 = useSharedValue(0);

  useEffect(() => {
    // Primary wave sinusoidal translation (Left-to-Right Flow)
    waveOffset1.value = withRepeat(
      withTiming(1, { duration: 3200, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );

    // Secondary wave counter-flow (Parallax Depth)
    waveOffset2.value = withRepeat(
      withTiming(1, { duration: 4200, easing: Easing.inOut(Easing.quad) }),
      -1,
      true
    );

    // Fluid pulsation (Simulating hydraulic pump pulse)
    fluidPulse.value = withRepeat(
      withSequence(
        withTiming(1.04, { duration: 1600, easing: Easing.ease }),
        withTiming(0.96, { duration: 1600, easing: Easing.ease })
      ),
      -1,
      true
    );

    // Rising fluid bubbles / droplets
    dropletY1.value = withRepeat(
      withTiming(1, { duration: 2400, easing: Easing.out(Easing.cubic) }),
      -1,
      false
    );

    dropletY2.value = withRepeat(
      withTiming(1, { duration: 3000, easing: Easing.out(Easing.cubic) }),
      -1,
      false
    );
  }, []);

  // Primary Wave Animated Style
  const waveStyle1 = useAnimatedStyle(() => {
    const translateX = interpolate(waveOffset1.value, [0, 1], [-25, 25]);
    const scaleY = interpolate(waveOffset1.value, [0, 1], [0.92, 1.08]);
    return {
      transform: [{ translateX }, { scaleY }],
    };
  });

  // Secondary Wave Animated Style (Counter-phase)
  const waveStyle2 = useAnimatedStyle(() => {
    const translateX = interpolate(waveOffset2.value, [0, 1], [20, -20]);
    const scaleY = interpolate(waveOffset2.value, [0, 1], [1.06, 0.94]);
    return {
      transform: [{ translateX }, { scaleY }],
    };
  });

  // Fluid Pulse Badge
  const pulseBadgeStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: fluidPulse.value }],
    };
  });

  // Bubble 1 Animation
  const bubble1Style = useAnimatedStyle(() => {
    const translateY = interpolate(dropletY1.value, [0, 1], [40, -10]);
    const opacity = interpolate(dropletY1.value, [0, 0.5, 1], [0.8, 1, 0]);
    const scale = interpolate(dropletY1.value, [0, 1], [0.5, 1.2]);
    return {
      opacity,
      transform: [{ translateY }, { scale }],
    };
  });

  // Bubble 2 Animation
  const bubble2Style = useAnimatedStyle(() => {
    const translateY = interpolate(dropletY2.value, [0, 1], [45, -15]);
    const opacity = interpolate(dropletY2.value, [0, 0.5, 1], [0.6, 0.9, 0]);
    const scale = interpolate(dropletY2.value, [0, 1], [0.4, 1.1]);
    return {
      opacity,
      transform: [{ translateY }, { scale }],
    };
  });

  const getThemeColors = () => {
    switch (variant) {
      case 'cyan':
      case 'orange':
        return {
          bg: '#FFF7ED',
          border: '#FDBA74',
          wave1: '#FED7AA80',
          wave2: '#FB923C40',
          accent: '#EA580C',
          text: '#9A3412',
        };
      case 'emerald':
        return {
          bg: '#ECFDF5',
          border: '#A7F3D0',
          wave1: '#A7F3D080',
          wave2: '#34D39940',
          accent: '#059669',
          text: '#065F46',
        };
      case 'amber':
      default:
        return {
          bg: '#FFFBEB',
          border: '#FDE68A',
          wave1: '#FDE68A80',
          wave2: '#F59E0B40',
          accent: '#D97706',
          text: '#92400E',
        };
    }
  };

  const colors = getThemeColors();

  return (
    <View style={[styles.container, { height, borderColor: colors.border }]}>
      {/* Background Fluid Basin */}
      <View style={[styles.basin, { backgroundColor: colors.bg }]} />

      {/* Layer 2: Secondary Fluid Wave (Counter Phase) */}
      <Animated.View
        style={[
          styles.waveLayer,
          styles.waveLayer2,
          { backgroundColor: colors.wave1 },
          waveStyle2,
        ]}
      />

      {/* Layer 1: Primary Foreground Fluid Wave */}
      <Animated.View
        style={[
          styles.waveLayer,
          styles.waveLayer1,
          { backgroundColor: colors.wave2 },
          waveStyle1,
        ]}
      />

      {/* Rising Fluid Droplets / Bubbles */}
      <Animated.View
        style={[
          styles.bubble,
          { left: '28%', backgroundColor: colors.accent },
          bubble1Style,
        ]}
      />
      <Animated.View
        style={[
          styles.bubble,
          { left: '72%', backgroundColor: colors.accent, width: 8, height: 8, borderRadius: 4 },
          bubble2Style,
        ]}
      />

      {/* Foreground Fluid Data Overlay */}
      <View style={styles.overlayContent}>
        <View style={styles.flowLeft}>
          <Animated.View style={[styles.pulseIconBox, { borderColor: colors.accent }, pulseBadgeStyle]}>
            <Ionicons name="water" size={14} color={colors.accent} />
          </Animated.View>
          <View>
            <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
            <Text style={styles.statusSubtext}>Laminar Fluid Circulation Active</Text>
          </View>
        </View>

        <View style={styles.flowRight}>
          <View style={[styles.pressureBadge, { borderColor: colors.accent }]}>
            <Text style={[styles.pressureText, { color: colors.accent }]}>{pressureBar} BAR</Text>
          </View>
          <Text style={styles.pressureSub}>Operating Pressure</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 14,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    marginBottom: 12,
  },
  basin: {
    ...StyleSheet.absoluteFill,
    opacity: 0.9,
  },
  waveLayer: {
    position: 'absolute',
    left: -40,
    right: -40,
    bottom: -20,
    height: 120,
    borderRadius: 45,
  },
  waveLayer1: {
    bottom: -35,
    borderTopLeftRadius: 60,
    borderTopRightRadius: 75,
  },
  waveLayer2: {
    bottom: -25,
    borderTopLeftRadius: 80,
    borderTopRightRadius: 50,
  },
  bubble: {
    position: 'absolute',
    bottom: 10,
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  overlayContent: {
    ...StyleSheet.absoluteFill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.45)', // subtle contrast scrim
  },
  flowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  pulseIconBox: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  statusSubtext: {
    color: '#64748B',
    fontSize: 9,
    marginTop: 1,
  },
  flowRight: {
    alignItems: 'flex-end',
  },
  pressureBadge: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  pressureText: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  pressureSub: {
    color: '#64748B',
    fontSize: 8,
    marginTop: 2,
    textTransform: 'uppercase',
  },
});
