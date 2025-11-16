// components/FeaturedCard.tsx
import { View, Text, TouchableOpacity, Image } from 'react-native';

interface FeaturedCardProps {
  title?: string;
  subtitle?: string;
  price?: string;
  gps?: string;
  onBook?: () => void;
  image?: string;
}

export default function FeaturedCard({
  title = "Colesseum Rome",
  subtitle = "Plaza en Colesse, Rome",
  price = "$20",
  gps = "SPOS AM",
  onBook,
  image
}: FeaturedCardProps) {
  return (
    <View className="mx-4 my-4 bg-white rounded-2xl shadow-sm overflow-hidden">
      <Image 
        source={image ? { uri: image } : require('@/assets/images/colesseum-featured.jpg')}
        className="w-full h-48"
        resizeMode="cover"
      />
      <View className="p-4">
        <View className="flex-row justify-between items-start mb-2">
          <View className="flex-1">
            <Text className="text-xl font-bold text-gray-800">{title}</Text>
            <Text className="text-gray-500">{subtitle}</Text>
          </View>
          <Text className="text-blue-500 font-bold text-lg">{price}</Text>
        </View>
        
        <View className="flex-row justify-between items-center mt-4">
          <View className="flex-row items-center">
            <Text className="text-gray-500 mr-2">GPS</Text>
            <Text className="text-gray-500">{gps}</Text>
          </View>
          <TouchableOpacity onPress={onBook} className="bg-blue-500 px-6 py-3 rounded-lg">
            <Text className="text-white font-semibold">Book now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}