// app/search.tsx
import { ScrollView, View, Text, TextInput, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import CityCard from '@/components/CityCard';

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches] = useState([
    'Colesseum Rome',
    'Mount Bronc',
    'Beach Resorts',
    'Mountain Trekking'
  ]);

  const searchResults = [
    { name: 'Colesseum', location: 'Rome' },
    { name: 'Mount Bronc', location: 'Al Norte' },
    { name: 'Salamanca Palace', location: 'Spain' },
    { name: 'Al Borne District', location: 'Italy' },
  ];

  return (
    <View className="flex-1 bg-gray-50">
      {/* Search Header */}
      <View className="px-4 pt-12 pb-4 bg-white">
        <Text className="text-2xl font-bold text-gray-800 mb-4">Search</Text>
        <View className="flex-row items-center bg-gray-100 rounded-lg px-4 py-3">
          <Ionicons name="search" size={20} color="#9CA3AF" />
          <TextInput
            placeholder="Search destinations, cities, attractions..."
            className="ml-2 flex-1 text-gray-700"
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {searchQuery.length === 0 ? (
          /* Recent Searches */
          <View className="px-4 py-4">
            <Text className="text-lg font-bold text-gray-800 mb-4">Recent Searches</Text>
            {recentSearches.map((search, index) => (
              <TouchableOpacity
                key={index}
                className="flex-row items-center py-3 border-b border-gray-200"
                onPress={() => setSearchQuery(search)}
              >
                <Ionicons name="time-outline" size={20} color="#9CA3AF" />
                <Text className="ml-3 text-gray-700">{search}</Text>
              </TouchableOpacity>
            ))}
            
            {/* Featured Destination */}
            <View className="mt-6">
              <Text className="text-lg font-bold text-gray-800 mb-4">Featured Destination</Text>
              <TouchableOpacity className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <Image 
                  source={require('@/assets/images/featured-search.png')}
                  className="w-full h-48"
                  resizeMode="cover"
                />
                <View className="p-4">
                  <Text className="text-xl font-bold text-gray-800">Santorini, Greece</Text>
                  <Text className="text-gray-500 mt-1">Beautiful island with stunning views</Text>
                  <View className="flex-row justify-between items-center mt-3">
                    <Text className="text-blue-500 font-bold text-lg">$45</Text>
                    <Text className="text-gray-500">⭐ 4.9</Text>
                  </View>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          /* Search Results */
          <View className="px-4 py-4">
            <Text className="text-lg font-bold text-gray-800 mb-4">
              Search Results for "{searchQuery}"
            </Text>
            <View className="flex-row flex-wrap justify-between">
              {searchResults.map((result, index) => (
                <CityCard
                  key={index}
                  name={result.name}
                  location={result.location}
                  size="large"
                />
              ))}
            </View>
          </View>
        )}

        {/* Popular Destinations */}
        <View className="px-4 py-4">
          <Text className="text-lg font-bold text-gray-800 mb-4">Popular Destinations</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {[
              { name: 'Eiffel Tower', location: 'Paris' },
              { name: 'Big Ben', location: 'London' },
              { name: 'Statue of Liberty', location: 'New York' },
              { name: 'Sydney Opera', location: 'Australia' },
            ].map((city, index) => (
              <CityCard
                key={index}
                name={city.name}
                location={city.location}
                size="small"
              />
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
}