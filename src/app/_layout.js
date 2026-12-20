import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native';
import { colors } from '../lib/theme';

const tabSymbols = {
  index: '◉',
  explore: '⌕',
  community: '⌂',
  learn: '✳',
};

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Tabs
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: colors.forest,
          tabBarInactiveTintColor: colors.muted,
          tabBarStyle: {
            height: 76,
            paddingTop: 9,
            paddingBottom: 12,
            borderTopColor: colors.line,
            backgroundColor: colors.surface,
          },
          tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: '700',
          },
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 19, fontWeight: '700' }}>
              {tabSymbols[route.name]}
            </Text>
          ),
        })}
      >
        <Tabs.Screen name="index" options={{ title: 'Today' }} />
        <Tabs.Screen name="explore" options={{ title: 'Explore' }} />
        <Tabs.Screen name="community" options={{ title: 'Community' }} />
        <Tabs.Screen name="learn" options={{ title: 'Learn' }} />
      </Tabs>
    </>
  );
}
