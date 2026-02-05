import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, FlatList, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, ChevronRight, Settings, CreditCard, Box, Users, Tag } from 'lucide-react-native';

const MASTER_DATA_TYPES = [
    { title: 'Unit Types', icon: Box, count: 5 },
    { title: 'Categories', icon: Tag, count: 8 },
    { title: 'Subcategories', icon: Tag, count: 12 },
    { title: 'Suppliers', icon: Users, count: 4 },
    { title: 'Payment Methods', icon: CreditCard, count: 3 },
    { title: 'Payment Status', icon: Settings, count: 3 },
    { title: 'Order Status', icon: Settings, count: 4 },
    { title: 'Product Categories', icon: Box, count: 6 },
];

export default function MasterfilesScreen() {
    return (
        <SafeAreaView className="flex-1 bg-slate-50" edges={['top']}>
            <StatusBar barStyle="dark-content" />
            <View className="flex-1 px-5 pt-2">
                {/* Header */}
                <View className="flex-row justify-between items-center mb-6">
                    <Text className="text-2xl font-bold text-slate-900">Masterfiles</Text>
                </View>

                {/* Search */}
                <View className="flex-row items-center bg-white border border-slate-200 rounded-xl px-3 h-12 mb-6">
                    <Search size={20} color="#94a3b8" />
                    <TextInput placeholder="Search settings..." className="flex-1 ml-2 text-base text-slate-900" placeholderTextColor="#94a3b8" />
                </View>

                <Text className="text-slate-500 font-bold mb-4 uppercase text-xs tracking-wider">System Data Management</Text>

                <ScrollView showsVerticalScrollIndicator={false}>
                    <View className="bg-white rounded-2xl border border-slate-100 overflow-hidden mb-10">
                        {MASTER_DATA_TYPES.map((item, index) => (
                            <TouchableOpacity
                                key={index}
                                className={`flex-row justify-between items-center p-4 ${index !== MASTER_DATA_TYPES.length - 1 ? 'border-b border-slate-50' : ''}`}
                            >
                                <View className="flex-row items-center gap-3">
                                    <View className="bg-slate-50 p-2 rounded-lg">
                                        <item.icon size={20} color="#64748b" />
                                    </View>
                                    <View>
                                        <Text className="text-slate-900 font-bold text-base">{item.title}</Text>
                                        <Text className="text-slate-400 text-xs">{item.count} items</Text>
                                    </View>
                                </View>
                                <ChevronRight size={20} color="#cbd5e1" />
                            </TouchableOpacity>
                        ))}
                    </View>
                </ScrollView>
            </View>
        </SafeAreaView>
    );
}
