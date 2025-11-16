// components/DestinationCard.tsx
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface DestinationCardProps {
  name: string;
  location: string;
  price: string;
  onPress?: () => void;
  onFavorite?: () => void;
  image?: string;
}

export default function DestinationCard({
  name,
  location,
  price,
  onPress,
  onFavorite,
  image
}: DestinationCardProps) {
  return (
    <TouchableOpacity onPress={onPress} className="bg-white rounded-2xl shadow-sm w-[48%] mb-4 overflow-hidden">
      <Image 
        source={image ? { uri: image } : require('@/assets/images/default-destination.jpg')}
        className="w-full h-32"
        resizeMode="cover"
      />
      <View className="p-3">
        <Text className="font-bold text-gray-800 text-lg">{name}</Text>
        <Text className="text-gray-500 text-sm">{location}</Text>
        <View className="flex-row justify-between items-center mt-2">
          <Text className="text-blue-500 font-semibold">{price}</Text>
          <TouchableOpacity onPress={onFavorite}>
            <Ionicons name="heart-outline" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}