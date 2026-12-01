import { Tabs } from 'expo-router';
import { tabScreenOptions, tabIcon } from '@/components/navigation/tabOptions';

export default function OwnerTabsLayout() {
  return (
    <Tabs screenOptions={tabScreenOptions}>
      <Tabs.Screen name="home" options={{ title: 'Home', tabBarIcon: tabIcon('home-outline') }} />
      <Tabs.Screen name="listings" options={{ title: 'Listings', tabBarIcon: tabIcon('bed-outline') }} />
      <Tabs.Screen name="requests" options={{ title: 'Requests', tabBarIcon: tabIcon('notifications-outline') }} />
      <Tabs.Screen name="chat" options={{ title: 'Chats', tabBarIcon: tabIcon('chatbubble-outline') }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: tabIcon('person-outline') }} />
    </Tabs>
  );
}
