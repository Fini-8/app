// components/CategoryTabs.tsx
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';

interface CategoryTabsProps {
  categories?: string[];
  selectedCategory?: string;
  onCategorySelect?: (category: string) => void;
}

export default function CategoryTabs({ 
  categories = ['Popular', 'Recommended', 'Most Viewed', 'Most Visited'],
  selectedCategory = 'Popular',
  onCategorySelect 
}: CategoryTabsProps) {
  return (
    <View className="px-4 py-2 bg-white">
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            onPress={() => onCategorySelect?.(category)}
            className={`px-4 py-2 rounded-full mr-2 ${
              category === selectedCategory ? 'bg-blue-500' : 'bg-gray-100'
            }`}
          >
            <Text
              className={`font-medium ${
                category === selectedCategory ? 'text-white' : 'text-gray-600'
              }`}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}