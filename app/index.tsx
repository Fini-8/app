// app/index.tsx
import { ScrollView, View } from 'react-native';
import Header from '@/components/Header';
import CategoryTabs from '@/components/CategoryTabs';
import CityGrid from '@/components/CityGrid';
import Categories from '@/components/Categories';
import FeaturedCard from '@/components/FeaturedCard';

export default function HomeScreen() {
  const cities = [
    { name: 'Colesseum', location: 'Rome' },
    { name: 'Mount Bronc', location: 'Al Norte' },
    { name: 'Colesseum', location: 'Salamanca' },
    { name: 'Al Borne', location: 'Al Borne' },
  ];

  return (
    <View className="flex-1 bg-gray-50">
      <View className="pt-12">
        <Header 
          title="Where do you want to go?"
          showSearch={true}
          searchPlaceholder="Discover city"
        />
      </View>
      
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        <CategoryTabs />
        
        <CityGrid
          title="Explore Cities"
          cities={cities}
          showViewAll={true}
        />
        
        <Categories />
        
        <FeaturedCard />
      </ScrollView>
    </View>
  );
}