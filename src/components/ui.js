import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing } from '../lib/theme';

export function Screen({ children, contentStyle }) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        contentContainerStyle={[styles.content, contentStyle]}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function PageHeader({ eyebrow, title, action }) {
  return (
    <View style={styles.pageHeader}>
      <View>
        {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
        <Text style={styles.pageTitle}>{title}</Text>
      </View>
      {action}
    </View>
  );
}

export function SectionHeading({ title, action }) {
  return (
    <View style={styles.sectionHeading}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action}
    </View>
  );
}

export function SmallLink({ label, onPress }) {
  return (
    <Pressable onPress={onPress} hitSlop={8}>
      <Text style={styles.smallLink}>{label}</Text>
    </Pressable>
  );
}

export function Tag({ children, tone = 'green' }) {
  return (
    <View style={[styles.tag, tone === 'orange' && styles.tagOrange, tone === 'blue' && styles.tagBlue]}>
      <Text style={[styles.tagText, tone === 'orange' && styles.tagTextOrange]}>{children}</Text>
    </View>
  );
}

export function ActionButton({ label, onPress, secondary = false, compact = false }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        secondary && styles.buttonSecondary,
        compact && styles.buttonCompact,
        pressed && styles.buttonPressed,
      ]}
    >
      <Text style={[styles.buttonText, secondary && styles.buttonTextSecondary, compact && styles.buttonTextCompact]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function ProgressBar({ progress, color = colors.forest }) {
  return (
    <View style={styles.progressTrack}>
      <View style={[styles.progressFill, { width: `${Math.min(100, Math.max(0, progress))}%`, backgroundColor: color }]} />
    </View>
  );
}

export const uiStyles = styles;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.page,
    paddingTop: 16,
    paddingBottom: 36,
    gap: 22,
  },
  pageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  eyebrow: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 5,
  },
  pageTitle: {
    color: colors.ink,
    fontSize: 29,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  smallLink: {
    color: colors.forest,
    fontSize: 13,
    fontWeight: '700',
  },
  tag: {
    alignSelf: 'flex-start',
    borderRadius: 100,
    backgroundColor: colors.forestSoft,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  tagOrange: {
    backgroundColor: '#FFF0E8',
  },
  tagBlue: {
    backgroundColor: colors.blue,
  },
  tagText: {
    color: colors.forest,
    fontSize: 11,
    fontWeight: '700',
  },
  tagTextOrange: {
    color: '#A55036',
  },
  button: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
    backgroundColor: colors.forest,
    paddingHorizontal: 18,
  },
  buttonSecondary: {
    backgroundColor: colors.forestSoft,
  },
  buttonCompact: {
    minHeight: 38,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  buttonPressed: {
    opacity: 0.78,
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    color: colors.surface,
    fontSize: 14,
    fontWeight: '700',
  },
  buttonTextSecondary: {
    color: colors.forest,
  },
  buttonTextCompact: {
    fontSize: 12,
  },
  progressTrack: {
    height: 7,
    overflow: 'hidden',
    borderRadius: 10,
    backgroundColor: '#E7EAE1',
  },
  progressFill: {
    height: '100%',
    borderRadius: 10,
  },
});
