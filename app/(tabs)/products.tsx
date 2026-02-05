import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput, FlatList, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, X, Search, Filter } from 'lucide-react-native';
import { ProductCard } from '../../components/ProductCard';

const MOCK_PRODUCTS = [
    { id: '1', name: 'Original BBQ Sauce', category: 'Sauces', ingredients: ['Tomato Paste', 'Sugar', 'Vinegar', 'Spices'], price: '₱150.00' },
    { id: '2', name: 'Spicy Garlic Oil', category: 'Oils', ingredients: ['Oil', 'Garlic', 'Chili Flakes'], price: '₱120.00' },
    { id: '3', name: 'Premium Soy Sauce', category: 'Sauces', ingredients: ['Soy Bean', 'Wheat', 'Salt'], price: '₱95.00' },
    { id: '4', name: 'Banana Ketchup', category: 'Condiments', ingredients: ['Banana', 'Sugar', 'Spices', 'Red Color'], price: '₱45.00' },
    { id: '5', name: 'Chili Paste', category: 'Condiments', ingredients: ['Chili', 'Oil', 'Garlic'], price: '₱85.00' },
    { id: '6', name: 'Testing Product', category: 'Others', ingredients: ['Test Ing 1'], },
];

export default function ProductsScreen() {
    const [modalVisible, setModalVisible] = useState(false);

    return (
        <SafeAreaView className="flex-1 bg-slate-50" edges={['top']}>
            <StatusBar barStyle="dark-content" />
            <View className="flex-1 px-5 pt-2">
                {/* Header */}
                <View className="flex-row justify-between items-center mb-4">
                    <Text className="text-2xl font-bold text-slate-900">Products</Text>
                    <TouchableOpacity onPress={() => setModalVisible(true)} className="bg-blue-600 p-2 rounded-full shadow-sm">
                        <Plus color="white" size={24} />
                    </TouchableOpacity>
                </View>

                {/* Search & Filter */}
                <View className="flex-row mb-4 space-x-2">
                    <View className="flex-1 bg-white flex-row items-center border border-slate-200 rounded-xl px-3 h-12">
                        <Search size={20} color="#94a3b8" />
                        <TextInput placeholder="Search products..." className="flex-1 ml-2 text-base text-slate-900" placeholderTextColor="#94a3b8" />
                    </View>
                    <TouchableOpacity className="bg-white justify-center items-center h-12 w-12 rounded-xl border border-slate-200 ml-2">
                        <Filter size={20} color="#64748b" />
                    </TouchableOpacity>
                </View>

                {/* Product Grid */}
                <View className="flex-1 pb-20">
                    <View className="flex-row flex-wrap justify-between">
                        {MOCK_PRODUCTS.map((item) => (
                            <ProductCard key={item.id} {...item} />
                        ))}
                    </View>
                </View>
            </View>

            {/* Add Product Modal */}
            <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
                <View className="flex-1 justify-end bg-black/50">
                    <View className="bg-white rounded-t-3xl p-5 h-[90%]">
                        <View className="flex-row justify-between items-center mb-6">
                            <Text className="text-xl font-bold text-slate-900">New Product</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)} className="bg-slate-100 p-2 rounded-full">
                                <X size={20} color="#64748b" />
                            </TouchableOpacity>
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}>
                            {/* Image Upload Placeholder */}
                            <View className="bg-slate-100 h-40 rounded-xl items-center justify-center mb-6 border-2 border-dashed border-slate-300">
                                <Text className="text-slate-400 font-bold">Tap to upload image</Text>
                            </View>

                            <View className="mb-4">
                                <Text className="text-slate-600 mb-2 font-medium">Product Name</Text>
                                <TextInput className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-base" placeholder="e.g. Special Sauce" />
                            </View>

                            <View className="mb-4">
                                <Text className="text-slate-600 mb-2 font-medium">Category</Text>
                                <TextInput className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-base" placeholder="Select Category" />
                            </View>

                            <View className="mb-4">
                                <Text className="text-slate-600 mb-2 font-medium">Ingredients</Text>
                                <TextInput className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-base" placeholder="Select Ingredients (Multi-select)" />
                            </View>

                            <View className="mb-4">
                                <Text className="text-slate-600 mb-2 font-medium">Description</Text>
                                <TextInput className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-base h-24" placeholder="Product description..." multilinetextAlignVertical="top" />
                            </View>

                            {/* Costing Section (Integrated) */}
                            <View className="mb-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
                                <Text className="text-blue-800 font-bold mb-2">Pricing Setup</Text>
                                <View className="flex-row items-center justify-between">
                                    <Text className="text-slate-600 font-medium">Selling Price</Text>
                                    <TextInput className="bg-white border border-blue-200 rounded-lg p-2 w-32 text-right" placeholder="₱ 0.00" keyboardType="numeric" />
                                </View>
                            </View>

                            <TouchableOpacity className="bg-blue-600 p-4 rounded-xl mt-4 items-center mb-10">
                                <Text className="text-white font-bold text-lg">Save Product</Text>
                            </TouchableOpacity>
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}
