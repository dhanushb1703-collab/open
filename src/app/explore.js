import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ActionButton, PageHeader, Screen, Tag } from '../components/ui';
import { colors } from '../lib/theme';

const filters = ['All', 'Volunteer', 'Reuse', 'Nature'];
const opportunities = [
  { id: 'garden', type: 'Nature', icon: '🌼', title: 'Plant a pollinator patch', group: 'Green Corner Collective', when: 'Sat · 10:00 AM', distance: '0.8 mi', spots: '6 spots left', tint: '#E7EEDC', points: 120 },
  { id: 'repair', type: 'Reuse', icon: '🪡', title: 'Community mend & repair cafe', group: 'Fix-It Friends', when: 'Sun · 1:00 PM', distance: '1.2 mi', spots: 'Bring one item', tint: '#F3E9D7', points: 80 },
  { id: 'creek', type: 'Volunteer', icon: '💧', title: 'Creekside clean-up walk', group: 'Watershed Watch', when: 'Wed · 5:30 PM', distance: '1.6 mi', spots: '12 neighbors going', tint: '#DDEBF0', points: 100 },
  { id: 'swap', type: 'Reuse', icon: '📚', title: 'Neighborhood book & plant swap', group: 'Porchlight Neighbors', when: 'Sat · 11:00 AM', distance: '0.5 mi', spots: 'Open to all', tint: '#EFE2E8', points: 60 },
];

export default function ExploreScreen() {
  const [filter, setFilter] = useState('All');
  const [joinedIds, setJoinedIds] = useState([]);
  const visibleOpportunities = useMemo(
    () => opportunities.filter((item) => filter === 'All' || item.type === filter),
    [filter],
  );

  function toggleJoin(id) {
    setJoinedIds((current) => (
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    ));
  }

  return (
    <Screen>
      <PageHeader eyebrow="MAKE IT HAPPEN" title="Explore" />
      <View style={styles.locationCard}>
        <View style={styles.locationPin}><Text style={styles.pinEmoji}>⌖</Text></View>
        <View style={styles.locationCopy}>
          <Text style={styles.locationLabel}>SAMPLE LOCATION</Text>
          <Text style={styles.locationName}>Your neighborhood</Text>
        </View>
        <Text style={styles.locationChange}>Change</Text>
      </View>

      <View style={styles.intro}>
        <Text style={styles.introTitle}>Good for the planet.{'\n'}Better together.</Text>
        <Text style={styles.introCopy}>Meet people nearby and turn small ideas into visible change.</Text>
      </View>

      <View style={styles.filters}>
        {filters.map((item) => (
          <Pressable key={item} onPress={() => setFilter(item)} style={[styles.filterChip, filter === item && styles.filterChipActive]}>
            <Text style={[styles.filterText, filter === item && styles.filterTextActive]}>{item}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.listHeader}>
        <Text style={styles.listTitle}>Upcoming near you</Text>
        <Text style={styles.resultCount}>{visibleOpportunities.length} actions</Text>
      </View>

      {visibleOpportunities.map((item) => {
        const joined = joinedIds.includes(item.id);
        return (
          <View key={item.id} style={styles.opportunityCard}>
            <View style={[styles.opportunityArtwork, { backgroundColor: item.tint }]}>
              <Text style={styles.opportunityEmoji}>{item.icon}</Text>
              <View style={styles.distancePill}><Text style={styles.distanceText}>⌖ {item.distance}</Text></View>
            </View>
            <View style={styles.opportunityBody}>
              <Tag tone={item.type === 'Reuse' ? 'orange' : item.type === 'Volunteer' ? 'blue' : 'green'}>{item.type.toUpperCase()}</Tag>
              <Text style={styles.opportunityTitle}>{item.title}</Text>
              <Text style={styles.groupName}>with {item.group}</Text>
              <View style={styles.eventDetails}>
                <Text style={styles.detailText}>◷  {item.when}</Text>
                <Text style={styles.detailText}>♧  {item.spots}</Text>
              </View>
              <View style={styles.opportunityFooter}>
                <Text style={styles.rewardText}>✦ {item.points} points</Text>
                <ActionButton
                  label={joined ? 'Going ✓' : 'Join action'}
                  compact
                  secondary={joined}
                  onPress={() => toggleJoin(item.id)}
                />
              </View>
            </View>
          </View>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  locationCard: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 13, borderRadius: 16, backgroundColor: colors.surface },
  locationPin: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', borderRadius: 12, backgroundColor: colors.forestSoft },
  pinEmoji: { color: colors.forest, fontSize: 20, fontWeight: '700' },
  locationCopy: { flex: 1 },
  locationLabel: { color: colors.muted, fontSize: 9, fontWeight: '800', letterSpacing: 0.8 },
  locationName: { color: colors.ink, fontSize: 13, fontWeight: '700', marginTop: 3 },
  locationChange: { color: colors.forest, fontSize: 11, fontWeight: '700' },
  intro: { paddingTop: 1 },
  introTitle: { color: colors.ink, fontSize: 28, lineHeight: 32, fontWeight: '800', letterSpacing: -0.8 },
  introCopy: { color: colors.muted, fontSize: 13, lineHeight: 19, marginTop: 8, maxWidth: 290 },
  filters: { flexDirection: 'row', gap: 8 },
  filterChip: { paddingVertical: 9, paddingHorizontal: 15, borderRadius: 30, backgroundColor: colors.surface },
  filterChipActive: { backgroundColor: colors.forest },
  filterText: { color: colors.muted, fontSize: 11, fontWeight: '700' },
  filterTextActive: { color: colors.surface },
  listHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  listTitle: { color: colors.ink, fontSize: 17, fontWeight: '800' },
  resultCount: { color: colors.muted, fontSize: 11 },
  opportunityCard: { overflow: 'hidden', borderRadius: 20, backgroundColor: colors.surface },
  opportunityArtwork: { height: 112, alignItems: 'center', justifyContent: 'center' },
  opportunityEmoji: { fontSize: 45 },
  distancePill: { position: 'absolute', right: 12, bottom: 10, paddingHorizontal: 9, paddingVertical: 6, borderRadius: 15, backgroundColor: '#FFFFFFE8' },
  distanceText: { color: colors.ink, fontSize: 10, fontWeight: '700' },
  opportunityBody: { padding: 15 },
  opportunityTitle: { color: colors.ink, fontSize: 16, lineHeight: 21, fontWeight: '800', marginTop: 9 },
  groupName: { color: colors.muted, fontSize: 11, marginTop: 3 },
  eventDetails: { gap: 6, paddingTop: 12 },
  detailText: { color: colors.muted, fontSize: 10 },
  opportunityFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 13, paddingTop: 12, borderTopWidth: 1, borderTopColor: colors.line },
  rewardText: { color: colors.forest, fontSize: 11, fontWeight: '800' },
});
