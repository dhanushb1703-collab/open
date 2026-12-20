import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ActionButton, PageHeader, ProgressBar, Screen, SectionHeading, SmallLink, Tag } from '../components/ui';
import { colors } from '../lib/theme';

const dailyActions = [
  { id: 'refill', icon: '💧', title: 'Carry a refillable bottle', points: '+20' },
  { id: 'walk', icon: '🚲', title: 'Choose a low-carbon trip', points: '+30' },
  { id: 'meal', icon: '🥬', title: 'Add a plant-powered meal', points: '+25' },
];

export default function TodayScreen() {
  const router = useRouter();
  const [completed, setCompleted] = useState(['refill', 'meal']);
  const [joined, setJoined] = useState(false);
  const doneCount = completed.length;

  function toggleAction(id) {
    setCompleted((current) => (
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    ));
  }

  return (
    <Screen>
      <PageHeader
        eyebrow="A FRESH START, ANY DAY"
        title="Good morning, Alex"
        action={<View style={styles.avatar}><Text style={styles.avatarText}>A</Text></View>}
      />

      <View style={styles.impactCard}>
        <View style={styles.impactTop}>
          <View>
            <Text style={styles.cardEyebrow}>SAMPLE IMPACT THIS MONTH</Text>
            <Text style={styles.impactValue}>18.4<Text style={styles.impactUnit}> kg</Text></Text>
            <Text style={styles.impactCaption}>carbon avoided, one choice at a time</Text>
          </View>
          <View style={styles.impactIcon}><Text style={styles.impactEmoji}>🌿</Text></View>
        </View>
        <View style={styles.impactDivider} />
        <View style={styles.impactStats}>
          <View><Text style={styles.statValue}>12</Text><Text style={styles.statLabel}>actions</Text></View>
          <View style={styles.statSeparator} />
          <View><Text style={styles.statValue}>7 days</Text><Text style={styles.statLabel}>current streak</Text></View>
          <View style={styles.pointsPill}><Text style={styles.pointsText}>✦ 340 pts</Text></View>
        </View>
      </View>

      <View>
        <SectionHeading
          title="Little things, daily"
          action={<SmallLink label={`${doneCount}/3 done`} />}
        />
        <View style={styles.checklist}>
          {dailyActions.map((action) => {
            const isDone = completed.includes(action.id);
            return (
              <Pressable
                accessibilityRole="checkbox"
                accessibilityState={{ checked: isDone }}
                key={action.id}
                onPress={() => toggleAction(action.id)}
                style={styles.checkRow}
              >
                <View style={styles.actionIcon}><Text style={styles.actionEmoji}>{action.icon}</Text></View>
                <View style={styles.checkCopy}>
                  <Text style={[styles.checkTitle, isDone && styles.checkTitleDone]}>{action.title}</Text>
                  <Text style={styles.pointsAward}>{isDone ? 'Completed today' : `${action.points} points`}</Text>
                </View>
                <View style={[styles.checkCircle, isDone && styles.checkCircleDone]}>
                  {isDone ? <Text style={styles.checkMark}>✓</Text> : null}
                </View>
              </Pressable>
            );
          })}
          <ProgressBar progress={(doneCount / dailyActions.length) * 100} color={colors.orange} />
        </View>
      </View>

      <View>
        <SectionHeading title="Growing near you" action={<SmallLink label="See all" onPress={() => router.push('/explore')} />} />
        <View style={styles.eventCard}>
          <View style={styles.eventArtwork}>
            <Text style={styles.eventArtworkEmoji}>🌱</Text>
            <View style={styles.eventDate}><Text style={styles.eventDateDay}>10</Text><Text style={styles.eventDateMonth}>AM</Text></View>
          </View>
          <View style={styles.eventBody}>
            <Tag>COMMUNITY GARDEN</Tag>
            <Text style={styles.eventTitle}>Plant a pollinator patch</Text>
            <Text style={styles.eventMeta}>Sat · 10:00 AM · 0.8 mi away</Text>
            <View style={styles.eventFooter}>
              <Text style={styles.eventPeople}>👥 18 neighbors going</Text>
              <ActionButton label={joined ? 'Joined ✓' : 'Join'} compact secondary={joined} onPress={() => setJoined((value) => !value)} />
            </View>
          </View>
        </View>
      </View>

      <Pressable style={styles.learnCard} onPress={() => router.push('/learn')}>
        <View style={styles.learnIcon}><Text style={styles.learnEmoji}>💡</Text></View>
        <View style={styles.learnCopy}>
          <Text style={styles.learnEyebrow}>A 2-MINUTE FIELD NOTE</Text>
          <Text style={styles.learnTitle}>What actually happens to your food scraps?</Text>
        </View>
        <Text style={styles.learnArrow}>→</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  avatar: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center', borderRadius: 21, backgroundColor: colors.lime },
  avatarText: { color: colors.forest, fontSize: 16, fontWeight: '800' },
  impactCard: { padding: 20, borderRadius: 24, backgroundColor: colors.forest },
  impactTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardEyebrow: { color: '#BCD2C3', fontSize: 10, fontWeight: '700', letterSpacing: 1.2 },
  impactValue: { color: '#FFFFFF', fontSize: 44, fontWeight: '800', letterSpacing: -1.5, marginTop: 8 },
  impactUnit: { fontSize: 20, fontWeight: '600' },
  impactCaption: { color: '#D5E0D7', fontSize: 12, marginTop: 1 },
  impactIcon: { width: 58, height: 58, alignItems: 'center', justifyContent: 'center', borderRadius: 20, backgroundColor: '#315747' },
  impactEmoji: { fontSize: 29 },
  impactDivider: { height: 1, backgroundColor: '#426252', marginVertical: 18 },
  impactStats: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  statValue: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  statLabel: { color: '#B9C9BD', fontSize: 10, marginTop: 3 },
  statSeparator: { width: 1, height: 28, backgroundColor: '#426252' },
  pointsPill: { marginLeft: 'auto', paddingHorizontal: 11, paddingVertical: 8, borderRadius: 20, backgroundColor: '#315747' },
  pointsText: { color: colors.lime, fontSize: 11, fontWeight: '800' },
  checklist: { padding: 15, gap: 14, borderRadius: 20, backgroundColor: colors.surface },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  actionIcon: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center', borderRadius: 13, backgroundColor: colors.background },
  actionEmoji: { fontSize: 18 },
  checkCopy: { flex: 1 },
  checkTitle: { color: colors.ink, fontSize: 13, fontWeight: '700' },
  checkTitleDone: { color: colors.muted, textDecorationLine: 'line-through' },
  pointsAward: { color: colors.muted, fontSize: 10, marginTop: 3 },
  checkCircle: { width: 23, height: 23, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: '#D8DDD5', borderRadius: 12 },
  checkCircleDone: { borderColor: colors.forest, backgroundColor: colors.forest },
  checkMark: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  eventCard: { overflow: 'hidden', borderRadius: 21, backgroundColor: colors.surface },
  eventArtwork: { height: 110, alignItems: 'center', justifyContent: 'center', backgroundColor: '#DCE9D6' },
  eventArtworkEmoji: { fontSize: 48 },
  eventDate: { position: 'absolute', top: 12, right: 12, width: 42, height: 46, alignItems: 'center', justifyContent: 'center', borderRadius: 12, backgroundColor: colors.surface },
  eventDateDay: { color: colors.forest, fontSize: 17, fontWeight: '800' },
  eventDateMonth: { color: colors.muted, fontSize: 9, fontWeight: '800', letterSpacing: 0.7 },
  eventBody: { padding: 15 },
  eventTitle: { color: colors.ink, fontSize: 17, fontWeight: '800', marginTop: 9 },
  eventMeta: { color: colors.muted, fontSize: 11, marginTop: 5 },
  eventFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 14 },
  eventPeople: { color: colors.muted, fontSize: 10 },
  learnCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 19, backgroundColor: '#F0EAD8' },
  learnIcon: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center', borderRadius: 14, backgroundColor: '#F9E2A8' },
  learnEmoji: { fontSize: 21 },
  learnCopy: { flex: 1 },
  learnEyebrow: { color: '#866F43', fontSize: 9, fontWeight: '800', letterSpacing: 0.7 },
  learnTitle: { color: colors.ink, fontSize: 12, fontWeight: '700', marginTop: 4, lineHeight: 17 },
  learnArrow: { color: colors.ink, fontSize: 19, fontWeight: '600' },
});
