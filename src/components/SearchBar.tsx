import React from 'react';
import { View, TextInput } from 'react-native';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { setSearchQuery } from '../store/slices/productsSlice';

const SearchBar: React.FC = () => {
  const dispatch = useAppDispatch();
  const searchQuery = useAppSelector(state => state.products.searchQuery);

  return (
    <View className="px-4 py-2 bg-white">
      <TextInput
        className="border border-gray-300 rounded-lg px-4 py-2 text-gray-800"
        placeholder="Search products..."
        value={searchQuery}
        onChangeText={(text) => dispatch(setSearchQuery(text))}
      />
    </View>
  );
};

export default SearchBar;