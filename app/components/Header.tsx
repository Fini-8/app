// components/Header.tsx
import { View, Text, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  showSearch?: boolean;
  searchPlaceholder?: string;
}

export default function Header({ 
  title = "Where do you want to go?", 
  showBack = false,
  onBack,
  showSearch = true,
  searchPlaceholder = "Discover city"
}: HeaderProps) {
  return (
    <View className="px-4 pb-4 bg-white">
      {showBack && onBack && (
        <View className="flex-row items-center mb-4">
          <Ionicons name="arrow-back" size={24} color="#374151" onPress={onBack} />
          <Text className="text-xl font-bold text-gray-800 ml-4 flex-1">{title}</Text>
        </View>
      )}
      
      {!showBack && (
        <Text className="text-2xl font-bold text-gray-800">{title}</Text>
      )}
      
      {showSearch && (
        <View className="flex-row items-center mt-4 bg-gray-100 rounded-lg px-4 py-3">
          <Ionicons name="search" size={20} color="#9CA3AF" />
          <TextInput
            placeholder={searchPlaceholder}
            className="ml-2 flex-1 text-gray-700"
            placeholderTextColor="#9CA3AF"
          />
        </View>
      )}
    </View>
  );
}