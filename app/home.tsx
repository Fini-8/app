// app/home.tsx
import { ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import Header from '@/components/Header';
import CategoryTabs from '@/components/CategoryTabs';
import CityGrid from '@/components/CityGrid';
import Categories from '@/components/Categories';
import FeaturedCard from '@/components/FeaturedCard';

export default function HomeScreen() {
  const router = useRouter();

  const cities = [
    { name: 'Colesseum', location: 'Rome' },
    { name: 'Mount Bronc', location: 'Al Norte' },
    { name: 'Colesseum', location: 'Salamanca' },
    { name: 'Al Borne', location: 'Al Borne' },
  ];

  return (
    <View className="flex-1 bg-gray-50 pt-12">
      <Header showSearch={true} />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        <CategoryTabs />
        
        <CityGrid
          cities={cities}
          showViewAll={true}
          onViewAll={() => router.push('/explore')}
        />
        
        <Categories />
        
        <FeaturedCard
          onBook={() => router.push('/destinations')}
        />
      </ScrollView>
    </View>
  );
}