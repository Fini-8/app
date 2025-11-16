// components/CityCard.tsx
import { View, Text, TouchableOpacity, Image } from 'react-native';

interface CityCardProps {
  name: string;
  location: string;
  onPress?: () => void;
  size?: 'small' | 'large';
  image?: string;
}

export default function CityCard({ name, location, onPress, size = 'small', image }: CityCardProps) {
  const isSmall = size === 'small';
  
  const getImageSource = () => {
    if (image) return { uri: image };
    
    // Default placeholder images based on location name
    const imageMap: { [key: string]: any } = {
      'Rome': require('@/assets/images/rome.jpg'),
      'Al Norte': require('@/assets/images/mountain.jpg'),
      'Salamanca': require('@/assets/images/salamanca.jpg'),
      'Al Borne': require('@/assets/images/borne.jpg'),
      'Paris': require('@/assets/images/paris.jpg'),
      'London': require('@/assets/images/london.jpg'),
      'Spain': require('@/assets/images/spain.jpg'),
      'Italy': require('@/assets/images/italy.jpg'),
      'New York': require('@/assets/images/newyork.jpg'),
      'Australia': require('@/assets/images/australia.jpg'),
    };
    
    return imageMap[location] || require('@/assets/images/default-placeholder.jpg');
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      className={`bg-white rounded-xl shadow-sm overflow-hidden mr-4 ${
        isSmall ? 'min-w-[120px]' : 'w-[48%] mb-4'
      }`}
    >
      <Image 
        source={getImageSource()}
        className={`w-full ${isSmall ? 'h-16' : 'h-32'}`}
        resizeMode="cover"
      />
      <View className="p-2">
        <Text className={`font-semibold text-gray-800 ${isSmall ? 'text-sm' : 'text-base'}`}>
          {name}
        </Text>
        <Text className={`text-gray-500 ${isSmall ? 'text-xs' : 'text-sm'}`}>
          {location}
        </Text>
      </View>
    </TouchableOpacity>
  );
}