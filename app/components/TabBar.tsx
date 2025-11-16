// components/TabBar.tsx
import { View, TouchableOpacity, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface TabBarProps {
  state: any;
  navigation: any;
}

export default function TabBar({ state, navigation }: TabBarProps) {
  const tabs = [
    {
      name: 'home',
      title: 'Home',
      icon: 'home',
    },
    {
      name: 'search',
      title: 'Search',
      icon: 'search',
    },
    {
      name: 'explore',
      title: 'Explore',
      icon: 'compass',
    },
    {
      name: 'settings',
      title: 'Settings',
      icon: 'settings',
    },
  ];

  return (
    <View className="flex-row bg-white border-t border-gray-200 h-16 px-2">
      {tabs.map((tab, index) => {
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: tab.name,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(tab.name);
          }
        };

        return (
          <TouchableOpacity
            key={tab.name}
            onPress={onPress}
            className="flex-1 items-center justify-center"
          >
            <Ionicons
              name={tab.icon as any}
              size={24}
              color={isFocused ? '#3B82F6' : '#9CA3AF'}
            />
            <Text
              className={`text-xs mt-1 ${
                isFocused ? 'text-blue-500' : 'text-gray-500'
              }`}
            >
              {tab.title}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}