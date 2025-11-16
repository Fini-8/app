// app/settings.tsx
import { ScrollView, View, Text, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [locationServices, setLocationServices] = useState(true);

  const settingsOptions = [
    {
      icon: 'notifications-outline',
      title: 'Notifications',
      type: 'toggle' as const,
      value: notifications,
      onValueChange: setNotifications,
    },
    {
      icon: 'moon-outline',
      title: 'Dark Mode',
      type: 'toggle' as const,
      value: darkMode,
      onValueChange: setDarkMode,
    },
    {
      icon: 'location-outline',
      title: 'Location Services',
      type: 'toggle' as const,
      value: locationServices,
      onValueChange: setLocationServices,
    },
  ];

  return (
    <View className="flex-1 bg-gray-50">
      <View className="pt-12">
        {/* Header */}
        <View className="px-4 pb-4 bg-white">
          <Text className="text-2xl font-bold text-gray-800">Settings</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {/* Settings Options */}
        <View className="bg-white mb-4">
          {settingsOptions.map((item, index) => (
            <View
              key={item.title}
              className={`flex-row items-center justify-between px-4 py-4 ${
                index !== settingsOptions.length - 1 ? 'border-b border-gray-100' : ''
              }`}
            >
              <View className="flex-row items-center">
                <Ionicons name={item.icon as any} size={24} color="#374151" />
                <Text className="text-gray-800 font-medium ml-4">{item.title}</Text>
              </View>
              <Switch
                value={item.value}
                onValueChange={item.onValueChange}
                trackColor={{ false: '#D1D5DB', true: '#3B82F6' }}
                thumbColor="#FFFFFF"
              />
            </View>
          ))}
        </View>

        {/* App Version */}
        <View className="items-center py-4">
          <Text className="text-gray-400">Travel App v1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
}