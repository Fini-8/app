// app/explore.tsx
import { ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import Header from '@/components/Header';
import CategoryTabs from '@/components/CategoryTabs';
import CityGrid from '@/components/CityGrid';

export default function ExploreScreen() {
  const router = useRouter();

  const destinations = [
    { name: 'Colesseum', location: 'Rome', price: '$20' },
    { name: 'Mount Bronc', location: 'Al Norte', price: '$15' },
    { name: 'Salamanca Palace', location: 'Spain', price: '$25' },
    { name: 'Al Borne District', location: 'Italy', price: '$18' },
    { name: 'Eiffel Tower', location: 'Paris', price: '$30' },
    { name: 'Big Ben', location: 'London', price: '$22' },
  ];

  return (
    <View className="flex-1 bg-gray-50 pt-12">
      <Header
        title="Explore Cities"
        showBack={false}
        showSearch={true}
        searchPlaceholder="Search destinations..."
      />

      <CategoryTabs
        categories={['All', 'Popular', 'Recommended', 'Nearby', 'Trending']}
        selectedCategory="All"
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <CityGrid
          cities={destinations.map(dest => ({ name: dest.name, location: dest.location }))}
          showViewAll={false}
          layout="grid"
        />
      </ScrollView>
    </View>
  );
}