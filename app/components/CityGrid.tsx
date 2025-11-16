// components/CityGrid.tsx
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import CityCard from './CityCard';

interface CityGridProps {
  title?: string;
  showViewAll?: boolean;
  onViewAll?: () => void;
  cities: Array<{ name: string; location: string }>;
  layout?: 'horizontal' | 'grid';
}

export default function CityGrid({ 
  title = "Explore Cities",
  showViewAll = true,
  onViewAll,
  cities,
  layout = 'horizontal'
}: CityGridProps) {
  const isHorizontal = layout === 'horizontal';

  return (
    <View className="px-4 py-4">
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-lg font-bold text-gray-800">{title}</Text>
        {showViewAll && (
          <TouchableOpacity onPress={onViewAll}>
            <Text className="text-blue-500">All</Text>
          </TouchableOpacity>
        )}
      </View>

      {isHorizontal ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {cities.map((city, index) => (
            <CityCard
              key={index}
              name={city.name}
              location={city.location}
              size="small"
            />
          ))}
        </ScrollView>
      ) : (
        <View className="flex-row flex-wrap justify-between">
          {cities.map((city, index) => (
            <CityCard
              key={index}
              name={city.name}
              location={city.location}
              size="large"
            />
          ))}
        </View>
      )}
    </View>
  );
}