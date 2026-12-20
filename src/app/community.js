import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { ActionButton, PageHeader, ProgressBar, Screen, SectionHeading, Tag } from '../components/ui';
import { colors } from '../lib/theme';

const initialUpdates = [
  { id: 'maya', initials: 'MK', name: 'Maya K.', time: '2 hours ago', color: '#E7D7C8', text: 'Our block just hit 100 new plants this spring! The little patch on Alder Street is already full of bees. 🐝', likes: 24, emoji: '🌻' },
  { id: 'jordan', initials: 'JR', name: 'Jordan R.', time: 'Yesterday', color: '#DDE6D6', text: 'Hosted my first repair afternoon. Three lamps and a wobbly chair have a second life now.', likes: 18, emoji: '🪑' },
];

export default function CommunityScreen() {
  const [likedIds, setLikedIds] = useState([]);
  const [updates, setUpdates] = useState(initialUpdates);
  const [draft, setDraft] = useState('');

  function toggleLike(id) {
    setLikedIds((current) => (
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    ));
  }

  function publishUpdate() {
    const text = draft.trim();
    if (!text) return;
    setUpdates((current) => [{
      id: `local-${Date.now()}`,
      initials: 'AL',
      name: 'Alex (you)',
      time: 'Just now',
      color: colors.lime,
      text,
      likes: 0,
      emoji: '🌱',
    }, ...current]);
    setDraft('');
  }

  return (
    <Screen>
      <PageHeader eyebrow="YOUR PEOPLE, YOUR PLACE" title="Community" />

      <View style={styles.hero}>
        <View style={styles.heroHeader}>
          <View><Text style={styles.heroEyebrow}>THIS MONTH, TOGETHER</Text><Text style={styles.heroTitle}>A little adds up.</Text></View>
          <Text style={styles.heroIcon}>🌎</Text>
        </View>
        <View style={styles.heroMetrics}>
          <View><Text style={styles.metricNumber}>2.8<Text style={styles.metricUnit}> t</Text></Text><Text style={styles.metricLabel}>CO₂ avoided*</Text></View>
          <View><Text style={styles.metricNumber}>436</Text><Text style={styles.metricLabel}>neighbors active</Text></View>
          <View><Text style={styles.metricNumber}>1.2k</Text><Text style={styles.metricLabel}>actions taken</Text></View>
        </View>
        <Text style={styles.estimateNote}>*Illustrative community estimate</Text>
      </View>

      <View style={styles.goalCard}>
        <View style={styles.goalTop}>
          <View style={styles.goalIcon}><Text style={styles.goalEmoji}>🌳</Text></View>
          <View style={styles.goalCopy}>
            <Text style={styles.goalEyebrow}>THIS WEEK'S NEIGHBORHOOD GOAL</Text>
            <Text style={styles.goalTitle}>Grow 500 native plants</Text>
          </View>
          <Text style={styles.goalCount}>382<Text style={styles.goalTotal}>/500</Text></Text>
        </View>
        <ProgressBar progress={76} color={colors.orange} />
        <Text style={styles.goalFoot}>118 more to reach our shared goal</Text>
      </View>

      <View>
        <SectionHeading title="Neighbors doing good" action={<Tag>436 MEMBERS</Tag>} />
        <View style={styles.leaderboard}>
          {[
            { rank: '01', initials: 'AL', name: 'Avery L.', note: '12 actions this month', score: '520', color: '#F1E2C7' },
            { rank: '02', initials: 'SK', name: 'Sam K.', note: '9 actions this month', score: '410', color: '#DDEBF0' },
            { rank: '03', initials: 'YOU', name: 'Alex (you)', note: '7 actions this month', score: '340', color: colors.lime },
          ].map((person) => (
            <View key={person.rank} style={styles.personRow}>
              <Text style={styles.rank}>{person.rank}</Text>
              <View style={[styles.personAvatar, { backgroundColor: person.color }]}><Text style={styles.personInitials}>{person.initials}</Text></View>
              <View style={styles.personCopy}><Text style={styles.personName}>{person.name}</Text><Text style={styles.personNote}>{person.note}</Text></View>
              <Text style={styles.personScore}>{person.score} <Text style={styles.scoreStar}>✦</Text></Text>
            </View>
          ))}
        </View>
      </View>

      <View>
        <SectionHeading title="The neighborhood board" action={<Text style={styles.sortLabel}>LATEST⌄</Text>} />
        <View style={styles.shareComposer}>
          <View style={styles.shareAvatar}><Text style={styles.shareAvatarText}>A</Text></View>
          <TextInput
            accessibilityLabel="Write a community update"
            multiline
            onChangeText={setDraft}
            placeholder="Share a small win with your neighbors..."
            placeholderTextColor={colors.muted}
            style={styles.shareInput}
            value={draft}
          />
          <ActionButton label="Post" compact onPress={publishUpdate} />
        </View>
        {updates.map((update) => {
          const liked = likedIds.includes(update.id);
          return (
            <View key={update.id} style={styles.postCard}>
              <View style={styles.postHeader}>
                <View style={[styles.postAvatar, { backgroundColor: update.color }]}><Text style={styles.personInitials}>{update.initials}</Text></View>
                <View style={styles.postByline}><Text style={styles.personName}>{update.name}</Text><Text style={styles.personNote}>{update.time}</Text></View>
                <Text style={styles.postMore}>···</Text>
              </View>
              <Text style={styles.postText}>{update.text}</Text>
              <View style={styles.postFooter}>
                <Pressable onPress={() => toggleLike(update.id)} style={styles.likeButton}>
                  <Text style={styles.likeText}>{liked ? '♥' : '♡'}  {update.likes + (liked ? 1 : 0)} appreciations</Text>
                </Pressable>
                <Text style={styles.postReaction}>{update.emoji}</Text>
              </View>
            </View>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { padding: 19, borderRadius: 23, backgroundColor: colors.forest },
  heroHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  heroEyebrow: { color: '#BFD0C4', fontSize: 9, fontWeight: '800', letterSpacing: 1 },
  heroTitle: { color: '#FFFFFF', fontSize: 22, fontWeight: '800', marginTop: 5 },
  heroIcon: { fontSize: 31 },
  heroMetrics: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 22 },
  metricNumber: { color: '#FFFFFF', fontSize: 21, fontWeight: '800' },
  metricUnit: { fontSize: 13 },
  metricLabel: { color: '#C4D2C9', fontSize: 9, marginTop: 4 },
  estimateNote: { color: '#93AC9B', fontSize: 8, marginTop: 13 },
  goalCard: { padding: 16, gap: 11, borderRadius: 19, backgroundColor: colors.surface },
  goalTop: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  goalIcon: { width: 39, height: 39, alignItems: 'center', justifyContent: 'center', borderRadius: 13, backgroundColor: '#EAF0DD' },
  goalEmoji: { fontSize: 20 },
  goalCopy: { flex: 1 },
  goalEyebrow: { color: colors.muted, fontSize: 8, fontWeight: '800', letterSpacing: 0.6 },
  goalTitle: { color: colors.ink, fontSize: 13, fontWeight: '800', marginTop: 4 },
  goalCount: { color: colors.forest, fontSize: 16, fontWeight: '800' },
  goalTotal: { color: colors.muted, fontSize: 10, fontWeight: '500' },
  goalFoot: { color: colors.muted, fontSize: 10 },
  leaderboard: { paddingHorizontal: 14, borderRadius: 18, backgroundColor: colors.surface },
  personRow: { minHeight: 62, flexDirection: 'row', alignItems: 'center', gap: 10, borderBottomWidth: 1, borderBottomColor: colors.line },
  rank: { width: 20, color: colors.muted, fontSize: 10, fontWeight: '700' },
  personAvatar: { width: 34, height: 34, alignItems: 'center', justifyContent: 'center', borderRadius: 17 },
  personInitials: { color: colors.ink, fontSize: 9, fontWeight: '800' },
  personCopy: { flex: 1 },
  personName: { color: colors.ink, fontSize: 11, fontWeight: '800' },
  personNote: { color: colors.muted, fontSize: 9, marginTop: 3 },
  personScore: { color: colors.ink, fontSize: 11, fontWeight: '800' },
  scoreStar: { color: '#C09036' },
  sortLabel: { color: colors.muted, fontSize: 9, fontWeight: '700' },
  shareComposer: { flexDirection: 'row', alignItems: 'center', gap: 9, padding: 12, borderRadius: 16, backgroundColor: colors.surface },
  shareAvatar: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center', borderRadius: 16, backgroundColor: colors.lime },
  shareAvatarText: { color: colors.forest, fontSize: 11, fontWeight: '800' },
  shareInput: { minHeight: 40, flex: 1, color: colors.ink, fontSize: 10, paddingVertical: 5 },
  postCard: { padding: 15, borderRadius: 18, backgroundColor: colors.surface },
  postHeader: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  postAvatar: { width: 34, height: 34, alignItems: 'center', justifyContent: 'center', borderRadius: 17 },
  postByline: { flex: 1 },
  postMore: { color: colors.muted, fontSize: 18 },
  postText: { color: colors.ink, fontSize: 12, lineHeight: 19, marginTop: 12 },
  postFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, paddingTop: 10, borderTopWidth: 1, borderTopColor: colors.line },
  likeButton: { paddingVertical: 2 },
  likeText: { color: colors.forest, fontSize: 10, fontWeight: '700' },
  postReaction: { fontSize: 17 },
});
