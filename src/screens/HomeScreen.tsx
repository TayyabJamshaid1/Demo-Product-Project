import React, { useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { fetchProducts, loadFavorites } from '../store/slices/productsSlice';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';

const HomeScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { products, loading, error, searchQuery, selectedCategory } =
    useAppSelector(state => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(loadFavorites());
  }, [dispatch]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory
      ? product.category === selectedCategory
      : true;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <SafeAreaView
        edges={['top']}
        className="flex-1 justify-center items-center bg-white"
      >
        <ActivityIndicator size="large" color="#0000ff" />
        <Text className="mt-4 text-gray-600 text-lg">Loading products...</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView
        edges={['top']}
        className="flex-1 justify-center items-center bg-white"
      >
        <Text className="text-red-500 text-lg">Error: {error}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-gray-100">
      <View className="bg-white pb-2">
        <Text className="text-2xl font-bold text-center text-gray-800 pt-4">
          Products
        </Text>
      </View>

      <SearchBar />
      <CategoryFilter />

      <FlatList
        data={filteredProducts}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <ProductCard product={item} />}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="flex-1 justify-center items-center mt-10">
            <Text className="text-gray-500 text-lg">No products found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default HomeScreen;
