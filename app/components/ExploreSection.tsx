// components/ExploreSection.tsx
import { View, Text, TouchableOpacity } from 'react-native';

export default function ExploreSection() {
  return (
    <View className="px-4 py-2">
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-lg font-bold text-gray-800">Explore Cities</Text>
        <TouchableOpacity>
          <Text className="text-blue-500">All</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}