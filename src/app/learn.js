import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ActionButton, PageHeader, ProgressBar, Screen, SectionHeading, Tag } from '../components/ui';
import { colors } from '../lib/theme';

const lessons = [
  { id: 'compost', category: 'WASTE LESS', icon: '🍎', title: 'A better ending for food scraps', summary: 'Composting basics for any home, even without a garden.', duration: '3 MIN', tint: '#F2E6D3', progress: 0 },
  { id: 'travel', category: 'MOVE LIGHTER', icon: '🚶', title: 'The hidden impact of short trips', summary: 'Simple swaps that make everyday journeys gentler.', duration: '4 MIN', tint: '#DDEBF0', progress: 45 },
  { id: 'nature', category: 'RESTORE NATURE', icon: '🐝', title: 'Make a tiny space pollinator-friendly', summary: 'Choose plants that welcome local bees and butterflies.', duration: '5 MIN', tint: '#E5ECD8', progress: 0 },
];

const quickTips = [
  { icon: '🛍️', title: 'Keep a tote by the door', category: 'REUSE' },
  { icon: '🔌', title: 'Unplug chargers when not in use', category: 'ENERGY' },
  { icon: '🥕', title: 'Plan one meal around what you have', category: 'FOOD' },
];

export default function LearnScreen() {
  const [completedIds, setCompletedIds] = useState([]);
  const [savedTip, setSavedTip] = useState(null);

  function toggleLesson(id) {
    setCompletedIds((current) => (
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    ));
  }

  return (
    <Screen>
      <PageHeader eyebrow="KNOW A LITTLE, DO A LOT" title="Learn" />
      <View style={styles.welcomeCard}>
        <View style={styles.welcomeCopy}>
          <Tag tone="orange">YOUR FIELD GUIDE</Tag>
          <Text style={styles.welcomeTitle}>Small lessons.{'\n'}Lasting change.</Text>
          <Text style={styles.welcomeText}>Practical, no-guilt ways to care for the place we share.</Text>
        </View>
        <Text style={styles.welcomeEmoji}>📖</Text>
      </View>

      <View>
        <SectionHeading title="Pick up where you left off" action={<Text style={styles.lessonProgress}>{completedIds.length}/3 done</Text>} />
        <View style={styles.lessonStack}>
          {lessons.map((lesson) => {
            const completed = completedIds.includes(lesson.id);
            return (
              <View key={lesson.id} style={styles.lessonCard}>
                <View style={[styles.lessonArtwork, { backgroundColor: lesson.tint }]}>
                  <Text style={styles.lessonEmoji}>{lesson.icon}</Text>
                  <Text style={styles.lessonDuration}>{lesson.duration}</Text>
                </View>
                <View style={styles.lessonBody}>
                  <Text style={styles.lessonCategory}>{lesson.category}</Text>
                  <Text style={styles.lessonTitle}>{lesson.title}</Text>
                  <Text style={styles.lessonSummary}>{lesson.summary}</Text>
                  <View style={styles.lessonBottom}>
                    <ProgressBar progress={completed ? 100 : lesson.progress} color={completed ? colors.forest : colors.orange} />
                    <Pressable accessibilityRole="button" onPress={() => toggleLesson(lesson.id)}>
                      <Text style={styles.lessonCta}>{completed ? 'Completed ✓' : lesson.progress ? 'Continue →' : 'Start →'}</Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      </View>

      <View>
        <SectionHeading title="A good idea for today" action={<Text style={styles.dailyLabel}>DAILY SPARK</Text>} />
        <View style={styles.tipCard}>
          <View style={styles.tipHeader}>
            <View style={styles.tipIcon}><Text style={styles.tipEmoji}>✨</Text></View>
            <View style={styles.tipCopy}>
              <Text style={styles.tipTitle}>Make the easy choice the easy choice.</Text>
              <Text style={styles.tipText}>Put your reusable cup where you’ll see it before heading out. Tiny reminders make new habits stick.</Text>
            </View>
          </View>
          <View style={styles.tipFooter}>
            <Text style={styles.tipSource}>HABIT BUILDING · 1 MIN READ</Text>
            <ActionButton label={savedTip === 'daily' ? 'Saved ✓' : 'Save tip'} compact secondary={savedTip === 'daily'} onPress={() => setSavedTip(savedTip === 'daily' ? null : 'daily')} />
          </View>
        </View>
      </View>

      <View>
        <SectionHeading title="Pocket-sized ideas" action={<Text style={styles.lessonProgress}>3 quick tips</Text>} />
        {quickTips.map((tip, index) => {
          const isSaved = savedTip === tip.title;
          return (
            <Pressable key={tip.title} style={styles.quickTip} onPress={() => setSavedTip(isSaved ? null : tip.title)}>
              <View style={styles.quickTipIcon}><Text style={styles.quickTipEmoji}>{tip.icon}</Text></View>
              <View style={styles.quickTipCopy}>
                <Text style={styles.quickTipCategory}>{tip.category}</Text>
                <Text style={styles.quickTipTitle}>{tip.title}</Text>
              </View>
              <Text style={styles.quickTipAction}>{isSaved ? '✓' : '＋'}</Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.note}>
        <Text style={styles.noteText}>No perfect choices needed. Every step counts, and learning is part of the journey.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  welcomeCard: { minHeight: 190, flexDirection: 'row', alignItems: 'center', padding: 20, overflow: 'hidden', borderRadius: 22, backgroundColor: '#E8ECDD' },
  welcomeCopy: { flex: 1, zIndex: 1 },
  welcomeTitle: { color: colors.ink, fontSize: 26, lineHeight: 29, fontWeight: '800', letterSpacing: -0.8, marginTop: 14 },
  welcomeText: { maxWidth: 215, color: colors.muted, fontSize: 11, lineHeight: 17, marginTop: 7 },
  welcomeEmoji: { fontSize: 75, marginLeft: -4, transform: [{ rotate: '-9deg' }] },
  lessonProgress: { color: colors.muted, fontSize: 10, fontWeight: '700' },
  lessonStack: { gap: 12 },
  lessonCard: { overflow: 'hidden', borderRadius: 19, backgroundColor: colors.surface },
  lessonArtwork: { height: 86, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 17 },
  lessonEmoji: { fontSize: 37 },
  lessonDuration: { paddingHorizontal: 9, paddingVertical: 6, borderRadius: 10, overflow: 'hidden', color: colors.ink, fontSize: 9, fontWeight: '800', backgroundColor: '#FFFFFFC7' },
  lessonBody: { padding: 14 },
  lessonCategory: { color: colors.forest, fontSize: 8, fontWeight: '800', letterSpacing: 1 },
  lessonTitle: { color: colors.ink, fontSize: 14, lineHeight: 19, fontWeight: '800', marginTop: 5 },
  lessonSummary: { color: colors.muted, fontSize: 10, lineHeight: 15, marginTop: 4 },
  lessonBottom: { flexDirection: 'row', alignItems: 'center', gap: 13, marginTop: 13 },
  lessonCta: { color: colors.forest, fontSize: 10, fontWeight: '800' },
  tipCard: { padding: 15, borderRadius: 19, backgroundColor: '#F1EAD9' },
  tipHeader: { flexDirection: 'row', gap: 11 },
  tipIcon: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', borderRadius: 12, backgroundColor: '#F9DDA4' },
  tipEmoji: { fontSize: 19 },
  tipCopy: { flex: 1 },
  tipTitle: { color: colors.ink, fontSize: 13, lineHeight: 18, fontWeight: '800' },
  tipText: { color: '#697263', fontSize: 10, lineHeight: 16, marginTop: 6 },
  tipFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 13, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#DFD7C5' },
  tipSource: { color: '#887B62', fontSize: 8, fontWeight: '800', letterSpacing: 0.4 },
  dailyLabel: { color: '#A4803D', fontSize: 8, fontWeight: '800', letterSpacing: 0.7 },
  quickTip: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: 15, backgroundColor: colors.surface },
  quickTipIcon: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', borderRadius: 12, backgroundColor: colors.background },
  quickTipEmoji: { fontSize: 17 },
  quickTipCopy: { flex: 1 },
  quickTipCategory: { color: colors.muted, fontSize: 8, fontWeight: '800', letterSpacing: 0.7 },
  quickTipTitle: { color: colors.ink, fontSize: 11, fontWeight: '700', marginTop: 4 },
  quickTipAction: { color: colors.forest, fontSize: 19, fontWeight: '600' },
  note: { padding: 14, borderRadius: 16, backgroundColor: colors.forestSoft },
  noteText: { color: colors.forest, fontSize: 11, lineHeight: 17, fontWeight: '600', textAlign: 'center' },
});
