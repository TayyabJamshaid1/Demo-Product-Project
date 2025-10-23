import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { setSelectedCategory } from '../store/slices/productsSlice';

const CategoryFilter: React.FC = () => {
  const dispatch = useAppDispatch();
  const { products, selectedCategory } = useAppSelector(state => state.products);

  const categories = Array.from(new Set(products.map(product => product.category)));

  return (
    <View className="bg-white py-2">
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-4">
        <TouchableOpacity
          className={`px-4 py-2 rounded-full mr-2 ${
            selectedCategory === null ? 'bg-blue-500' : 'bg-gray-200'
          }`}
          onPress={() => dispatch(setSelectedCategory(null))}
        >
          <Text className={selectedCategory === null ? 'text-white' : 'text-gray-800'}>
            All
          </Text>
        </TouchableOpacity>
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            className={`px-4 py-2 rounded-full mr-2 ${
              selectedCategory === category ? 'bg-blue-500' : 'bg-gray-200'
            }`}
            onPress={() => dispatch(setSelectedCategory(category))}
          >
            <Text className={selectedCategory === category ? 'text-white' : 'text-gray-800'}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default CategoryFilter;