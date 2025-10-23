import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ProductCardProps } from '../types';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { toggleFavorite } from '../store/slices/productsSlice';
import AntDesign from 'react-native-vector-icons/AntDesign';

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigation = useNavigation<any>();
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(state => state.products.favorites);
  
  const isFavorite = favorites.includes(product.id);

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(product.id));
  };

  const handlePress = () => {
    navigation.navigate('ProductDetails', { product });
  };

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.8}>
      <View className="bg-white rounded-lg shadow-md p-4 mb-4 mx-2">
        <View className="flex-row">
          <Image
            source={{ uri: product.image }}
            className="w-20 h-20 rounded-lg"
            resizeMode="contain"
          />
          <View className="flex-1 ml-4">
            <Text className="text-lg font-semibold text-gray-800 mb-1" numberOfLines={2}>
              {product.title}
            </Text>
            <Text className="text-xl font-bold text-green-600 mb-2">
              ${product.price}
            </Text>
            <Text className="text-sm text-gray-600 mb-2" numberOfLines={2}>
              {product.category}
            </Text>
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <Text className="text-yellow-500 mr-1">★</Text>
                <Text className="text-gray-600">
                  {product.rating.rate} ({product.rating.count})
                </Text>
              </View>
              <TouchableOpacity onPress={handleToggleFavorite} className='w-10 h-7 flex justify-center items-center '>
                <AntDesign
                  name="heart"
                  size={20}
                  color={isFavorite ? '#EA2263' : 'gray'}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ProductCard;
