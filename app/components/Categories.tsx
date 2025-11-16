// components/Categories.tsx
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';

interface Category {
  name: string;
  icon: string;
}

interface CategoriesProps {
  categories?: Category[];
  onCategoryPress?: (category: Category) => void;
}

export default function Categories({ 
  categories = [
    { name: 'Mountain', icon: '🏔️' },
    { name: 'Beach', icon: '🏖️' },
    { name: 'Park', icon: '🌳' },
    { name: 'Park Pty', icon: '🏞️' },
  ],
  onCategoryPress 
}: CategoriesProps) {
  return (
    <View className="px-4 py-4">
      <Text className="text-lg font-bold text-gray-800 mb-4">Categories</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {categories.map((category, index) => (
          <TouchableOpacity
            key={category.name}
            onPress={() => onCategoryPress?.(category)}
            className="items-center mr-6"
          >
            <View className="w-16 h-16 bg-gray-100 rounded-full items-center justify-center mb-2">
              <Text className="text-2xl">{category.icon}</Text>
            </View>
            <Text className="text-gray-700">{category.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}