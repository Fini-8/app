// app/destinations.tsx
import { ScrollView, View, Text, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function DestinationScreen() {
  const router = useRouter();
  
  return (
    <View className="flex-1 bg-white">
      {/* Header with Back Button */}
      <View className="px-4 pt-12 pb-4 bg-white">
        <View className="flex-row items-center justify-between mb-4">
          <Ionicons name="arrow-back" size={24} color="#374151" onPress={() => router.back()} />
          <Text className="text-xl font-bold text-gray-800">Destination</Text>
          <TouchableOpacity>
            <Ionicons name="heart-outline" size={24} color="#374151" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Destination Image */}
        <Image 
          source={require('@/assets/images/colesseum-detail.jpg')}
          className="w-full h-80"
          resizeMode="cover"
        />

        {/* Destination Info */}
        <View className="p-4">
          <View className="flex-row justify-between items-start mb-2">
            <View className="flex-1">
              <Text className="text-2xl font-bold text-gray-800 mb-1">Colesseum Rome</Text>
              <Text className="text-gray-500 text-base">Plaza en Colesse, Rome</Text>
            </View>
            <Text className="text-blue-500 font-bold text-2xl">$20</Text>
          </View>

          {/* Rating and Location */}
          <View className="flex-row items-center space-x-4 mt-3">
            <View className="flex-row items-center">
              <Ionicons name="star" size={16} color="#F59E0B" />
              <Text className="text-gray-700 ml-1">4.8</Text>
              <Text className="text-gray-500 ml-1">(2,457 reviews)</Text>
            </View>
            <View className="flex-row items-center">
              <Ionicons name="location" size={16} color="#6B7280" />
              <Text className="text-gray-500 ml-1">Rome, Italy</Text>
            </View>
          </View>

          {/* Gallery */}
          <View className="mt-6">
            <Text className="text-lg font-bold text-gray-800 mb-3">Gallery</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {[1, 2, 3, 4].map((item) => (
                <Image 
                  key={item}
                  source={require('@/assets/images/gallery-placeholder.jpg')}
                  className="w-24 h-24 rounded-lg mr-2"
                  resizeMode="cover"
                />
              ))}
            </ScrollView>
          </View>

          {/* GPS Info */}
          <View className="bg-gray-50 rounded-lg p-4 mt-4">
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="text-gray-500 text-sm">GPS Location</Text>
                <Text className="text-gray-800 font-semibold">SPOS AM</Text>
              </View>
              <TouchableOpacity className="flex-row items-center bg-blue-500 px-4 py-2 rounded-lg">
                <Ionicons name="navigate" size={16} color="#FFFFFF" />
                <Text className="text-white font-semibold ml-2">Navigate</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Description */}
          <View className="mt-6">
            <Text className="text-lg font-bold text-gray-800 mb-2">About</Text>
            <Text className="text-gray-600 leading-6">
              The Colosseum is an oval amphitheatre in the centre of the city of Rome, Italy, 
              just east of the Roman Forum. It is the largest ancient amphitheatre ever built, 
              and is still the largest standing amphitheatre in the world today, despite its age.
            </Text>
          </View>

          {/* Features */}
          <View className="mt-6">
            <Text className="text-lg font-bold text-gray-800 mb-3">Features</Text>
            <View className="flex-row flex-wrap">
              {['Free WiFi', 'Parking', 'Guided Tour', 'Accessible', 'Restrooms', 'Food Court'].map((feature, index) => (
                <View key={index} className="flex-row items-center bg-blue-50 rounded-full px-3 py-2 mr-2 mb-2">
                  <Ionicons name="checkmark" size={16} color="#3B82F6" />
                  <Text className="text-blue-700 ml-1 text-sm">{feature}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Reviews Preview */}
          <View className="mt-6">
            <Text className="text-lg font-bold text-gray-800 mb-3">Reviews</Text>
            <View className="bg-gray-50 rounded-lg p-4">
              <View className="flex-row items-center mb-2">
                <Image 
                  source={require('@/assets/images/user-avatar.jpg')}
                  className="w-10 h-10 rounded-full"
                />
                <View className="ml-3">
                  <Text className="font-semibold text-gray-800">John Doe</Text>
                  <View className="flex-row items-center">
                    <Ionicons name="star" size={14} color="#F59E0B" />
                    <Text className="text-gray-600 text-sm ml-1">5.0</Text>
                  </View>
                </View>
              </View>
              <Text className="text-gray-600">
                Amazing historical site! The guided tour was informative and the views were spectacular.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Book Now Footer */}
      <View className="px-4 py-4 bg-white border-t border-gray-200">
        <TouchableOpacity className="bg-blue-500 py-4 rounded-lg flex-row justify-center items-center">
          <Ionicons name="calendar" size={20} color="#FFFFFF" />
          <Text className="text-white font-semibold text-lg ml-2">Book Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}