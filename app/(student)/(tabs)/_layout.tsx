import { Tabs } from 'expo-router';
import { tabScreenOptions, tabIcon, centerTabIcon } from '@/components/navigation/tabOptions';

export default function StudentTabsLayout() {
  return (
    <Tabs screenOptions={tabScreenOptions}>
      <Tabs.Screen name="home" options={{ title: 'Home', tabBarIcon: tabIcon('home-outline') }} />
      <Tabs.Screen name="rooms" options={{ title: 'Rooms', tabBarIcon: tabIcon('bed-outline') }} />
      <Tabs.Screen
        name="matches"
        options={{ title: 'Match', tabBarIcon: centerTabIcon('heart-outline') }}
      />
      <Tabs.Screen name="chat" options={{ title: 'Chats', tabBarIcon: tabIcon('chatbubble-outline') }} />
      <Tabs.Screen name="living" options={{ title: 'Living', tabBarIcon: tabIcon('clipboard-outline') }} />
    </Tabs>
  );
}
