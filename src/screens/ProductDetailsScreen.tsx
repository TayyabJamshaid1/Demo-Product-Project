import React, { useMemo } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { toggleFavorite } from '../store/slices/productsSlice';
import { Product } from '../types';
import { SafeAreaView } from 'react-native-safe-area-context';

const ProductDetailsScreen: React.FC = () => {
  const route = useRoute();
  const { product }: any = route.params;
  const navigation = useNavigation<any>();
  const dispatch = useAppDispatch();

  const { products, favorites } = useAppSelector(state => state.products);
  const isFavorite = favorites.includes(product.id);

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(product.id));
  };

  // ✅ Get related products of the same category (excluding the current one)
  const relatedProducts = useMemo(() => {
    if (!product || !products) return [];
    return products.filter(
      (p: any) => p.category === product.category && p.id !== product.id,
    );
  }, [product, products]);
  const handleProductPress = (item: Product) => {
    navigation.push('ProductDetails', { product: item });
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} className="flex-1 bg-white">
      <ScrollView className="flex-1 bg-white p-4 mb-5">
        {/* Product Image & Favorite */}
        <View className="items-center mb-4">
          <Image
            source={{ uri: product.image }}
            className="w-64 h-64 rounded-lg"
            resizeMode="contain"
          />
          <TouchableOpacity
            onPress={handleToggleFavorite}
            className="absolute top-2 right-2"
          >
            <AntDesign
              name="heart"
              size={28}
              color={isFavorite ? '#EA2263' : 'gray'}
            />
          </TouchableOpacity>
        </View>

        {/* Product Info */}
        <Text className="text-2xl font-bold text-gray-900 mb-2">
          {product.title}
        </Text>
        <Text className="text-xl font-semibold text-green-600 mb-4">
          ${product.price}
        </Text>

        <View className="flex-row items-center mb-2">
          <Text className="text-yellow-500 mr-1">★</Text>
          <Text className="text-gray-600">
            {product.rating.rate} ({product.rating.count} reviews)
          </Text>
        </View>

        <Text className="text-gray-500 italic mb-3">{product.category}</Text>

        <Text className="text-gray-700 text-base leading-relaxed mb-8">
          {product.description}
        </Text>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <View className="mt-6">
            <Text className="text-xl font-semibold text-gray-800 mb-3">
              Related Products
            </Text>
            <FlatList
              data={relatedProducts}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={item => item.id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => handleProductPress(item)}
                  className="mr-4 bg-white rounded-lg shadow-md p-3 w-44"
                  activeOpacity={0.8}
                >
                  <Image
                    source={{ uri: item.image }}
                    className="w-full h-32 rounded-lg mb-2"
                    resizeMode="contain"
                  />
                  <Text
                    className="text-sm font-semibold text-gray-800 mb-1"
                    numberOfLines={2}
                  >
                    {item.title}
                  </Text>
                  <Text className="text-green-600 font-bold">
                    ${item.price}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProductDetailsScreen;
