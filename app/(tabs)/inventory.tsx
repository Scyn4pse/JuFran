import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput, FlatList, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, X, Search, Filter } from 'lucide-react-native';
import { IngredientCard } from '../../components/InventoryCard';

const MOCK_INGREDIENTS = [
    { id: '1', name: 'Spicy Sauce', quantity: '200', unit: 'ml', category: 'Sauces', supplier: 'ABC Supply', expiry: '2026-12-01', isLowStock: true },
    { id: '2', name: 'Flour', quantity: '50', unit: 'kg', category: 'Dry Goods', supplier: 'Bakery Wholesaler', expiry: '2027-01-15' },
    { id: '3', name: 'Fresh Milk', quantity: '12', unit: 'L', category: 'Dairy', supplier: 'Local Farm', expiry: '2026-02-10', isLowStock: true, isExpiringSoon: true },
    { id: '4', name: 'Eggs', quantity: '300', unit: 'pcs', category: 'Dairy', supplier: 'Poultry Inc.', expiry: '2026-02-20', isExpiringSoon: true },
    { id: '5', name: 'Sugar', quantity: '100', unit: 'kg', category: 'Dry Goods', supplier: 'Sweet Co.', expiry: '2028-06-01' },
    { id: '6', name: 'Tomato Paste', quantity: '45', unit: 'cans', category: 'Canned Goods', supplier: 'Global Foods', expiry: '2027-08-20' },
    { id: '7', name: 'Salt', quantity: '20', unit: 'kg', category: 'Dry Goods', supplier: 'Local Market', expiry: '2029-01-01' },
];

export default function InventoryScreen() {
    const [modalVisible, setModalVisible] = useState(false);

    return (
        <SafeAreaView className="flex-1 bg-slate-50" edges={['top']}>
            <StatusBar barStyle="dark-content" />
            <View className="flex-1 px-5 pt-2">
                {/* Header */}
                <View className="flex-row justify-between items-center mb-4">
                    <Text className="text-2xl font-bold text-slate-900">Inventory</Text>
                    <TouchableOpacity onPress={() => setModalVisible(true)} className="bg-blue-600 p-2 rounded-full shadow-sm">
                        <Plus color="white" size={24} />
                    </TouchableOpacity>
                </View>

                {/* Search & Filter */}
                <View className="flex-row mb-4 space-x-2">
                    <View className="flex-1 bg-white flex-row items-center border border-slate-200 rounded-xl px-3 h-12">
                        <Search size={20} color="#94a3b8" />
                        <TextInput placeholder="Search ingredients..." className="flex-1 ml-2 text-base text-slate-900" placeholderTextColor="#94a3b8" />
                    </View>
                    <TouchableOpacity className="bg-white justify-center items-center h-12 w-12 rounded-xl border border-slate-200 ml-2">
                        <Filter size={20} color="#64748b" />
                    </TouchableOpacity>
                </View>

                {/* Summary Cards */}
                <View className="flex-row justify-between mb-4">
                    <View className="bg-blue-50 p-3 rounded-xl w-[31%] items-center">
                        <Text className="text-blue-500 font-bold text-lg">145</Text>
                        <Text className="text-blue-400 text-xs">Total Items</Text>
                    </View>
                    <View className="bg-red-50 p-3 rounded-xl w-[31%] items-center">
                        <Text className="text-red-500 font-bold text-lg">8</Text>
                        <Text className="text-red-400 text-xs">Low Stock</Text>
                    </View>
                    <View className="bg-orange-50 p-3 rounded-xl w-[31%] items-center">
                        <Text className="text-orange-500 font-bold text-lg">12</Text>
                        <Text className="text-orange-400 text-xs">Expiring</Text>
                    </View>
                </View>

                {/* List */}
                <FlatList
                    data={MOCK_INGREDIENTS}
                    keyExtractor={item => item.id}
                    renderItem={({ item }) => (
                        <IngredientCard {...item} />
                    )}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 80 }}
                />
            </View>

            {/* Add Item Modal */}
            <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
                <View className="flex-1 justify-end bg-black/50">
                    <View className="bg-white rounded-t-3xl p-5 h-[85%]">
                        <View className="flex-row justify-between items-center mb-6">
                            <Text className="text-xl font-bold text-slate-900">Add New Ingredient</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)} className="bg-slate-100 p-2 rounded-full">
                                <X size={20} color="#64748b" />
                            </TouchableOpacity>
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}>
                            {/* Form Fields */}
                            <View className="mb-4">
                                <Text className="text-slate-600 mb-2 font-medium">Ingredient Name</Text>
                                <TextInput className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-base" placeholder="e.g. Tomato Sauce" />
                            </View>

                            <View className="flex-row justify-between mb-4 space-x-4">
                                <View className="flex-1 mr-2">
                                    <Text className="text-slate-600 mb-2 font-medium">Quantity</Text>
                                    <TextInput className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-base" placeholder="0" keyboardType="numeric" />
                                </View>
                                <View className="flex-1 ml-2">
                                    <Text className="text-slate-600 mb-2 font-medium">Unit</Text>
                                    <TextInput className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-base" placeholder="kg, L, pcs" />
                                </View>
                            </View>

                            <View className="mb-4">
                                <Text className="text-slate-600 mb-2 font-medium">Category</Text>
                                <TextInput className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-base" placeholder="Select Category" />
                            </View>

                            <View className="mb-4">
                                <Text className="text-slate-600 mb-2 font-medium">Supplier</Text>
                                <TextInput className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-base" placeholder="Select Supplier" />
                            </View>

                            <View className="mb-4">
                                <Text className="text-slate-600 mb-2 font-medium">Stock Alert Level</Text>
                                <TextInput className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-base" placeholder="Min. quantity before alert" keyboardType="numeric" />
                            </View>

                            <TouchableOpacity className="bg-blue-600 p-4 rounded-xl mt-4 items-center mb-10">
                                <Text className="text-white font-bold text-lg">Save Ingredient</Text>
                            </TouchableOpacity>
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}
