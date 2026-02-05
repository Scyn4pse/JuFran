import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput, FlatList, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, X, Search, Filter, ShoppingCart, Minus, Trash2 } from 'lucide-react-native';

const MOCK_ORDERS = [
    { id: '1001', customer: 'Juan Dela Cruz', items: 3, total: '₱450.00', status: 'Completed', payment: 'Paid', date: 'Oct 24, 10:30 AM' },
    { id: '1002', customer: 'Maria Clara', items: 1, total: '₱120.00', status: 'Pending', payment: 'Unpaid', date: 'Oct 24, 11:15 AM' },
    { id: '1003', customer: 'Pedro Penduko', items: 5, total: '₱890.00', status: 'Pending', payment: 'Downpayment', date: 'Oct 24, 11:45 AM' },
];

export default function POSScreen() {
    const [modalVisible, setModalVisible] = useState(false);
    const [badUnitVisible, setBadUnitVisible] = useState(false);

    return (
        <SafeAreaView className="flex-1 bg-slate-50" edges={['top']}>
            <StatusBar barStyle="dark-content" />
            <View className="flex-1 px-5 pt-2">
                {/* Header */}
                <View className="flex-row justify-between items-center mb-4">
                    <Text className="text-2xl font-bold text-slate-900">POS Order System</Text>
                    <View className="flex-row space-x-2">
                        <TouchableOpacity onPress={() => setBadUnitVisible(true)} className="bg-red-100 p-2 rounded-full">
                            <Trash2 color="#ef4444" size={24} />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => setModalVisible(true)} className="bg-blue-600 p-2 rounded-full shadow-sm ml-2">
                            <Plus color="white" size={24} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Filters */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4 max-h-10">
                    {['All Orders', 'Pending', 'Completed', 'Paid', 'Unpaid'].map((filter, i) => (
                        <TouchableOpacity key={i} className={`mr-2 px-4 py-2 rounded-full ${i === 0 ? 'bg-slate-800' : 'bg-white border border-slate-200'}`}>
                            <Text className={`font-medium ${i === 0 ? 'text-white' : 'text-slate-600'}`}>{filter}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Order List */}
                <FlatList
                    data={MOCK_ORDERS}
                    keyExtractor={item => item.id}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 80 }}
                    renderItem={({ item }) => (
                        <View className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 mb-3">
                            <View className="flex-row justify-between items-start mb-2">
                                <View>
                                    <Text className="text-slate-900 font-bold text-lg">Order #{item.id}</Text>
                                    <Text className="text-slate-500 text-sm">{item.customer}</Text>
                                </View>
                                <View className={`px-2 py-1 rounded-md ${item.status === 'Completed' ? 'bg-green-100' : 'bg-orange-100'}`}>
                                    <Text className={`text-xs font-bold ${item.status === 'Completed' ? 'text-green-700' : 'text-orange-700'}`}>{item.status}</Text>
                                </View>
                            </View>

                            <View className="flex-row justify-between items-center mt-2 pt-2 border-t border-slate-50">
                                <Text className="text-slate-500">{item.items} Items • {item.date}</Text>
                                <View className="items-end">
                                    <Text className="text-slate-900 font-bold text-lg">{item.total}</Text>
                                    <Text className={`text-xs ${item.payment === 'Paid' ? 'text-green-600' : 'text-red-500'} font-medium`}>{item.payment}</Text>
                                </View>
                            </View>
                        </View>
                    )}
                />
            </View>

            {/* New Order Modal */}
            <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
                <View className="flex-1 justify-end bg-black/50">
                    <View className="bg-white rounded-t-3xl p-5 h-[92%]">
                        <View className="flex-row justify-between items-center mb-6">
                            <Text className="text-xl font-bold text-slate-900">New Order</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)} className="bg-slate-100 p-2 rounded-full">
                                <X size={20} color="#64748b" />
                            </TouchableOpacity>
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}>
                            {/* Customer Info */}
                            <View className="mb-4">
                                <Text className="text-slate-600 mb-2 font-medium">Customer Name</Text>
                                <TextInput className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-base" placeholder="Enter name" />
                            </View>

                            {/* Add Products Placeholder */}
                            <View className="mb-4">
                                <Text className="text-slate-600 mb-2 font-medium">Order Items</Text>
                                <View className="bg-slate-50 border border-slate-200 rounded-xl p-4 items-center border-dashed">
                                    <Plus color="#94a3b8" size={24} />
                                    <Text className="text-slate-400 font-medium mt-1">Add Product</Text>
                                </View>
                            </View>

                            {/* Mock Item Row */}
                            <View className="flex-row justify-between items-center mb-4 bg-slate-50 p-3 rounded-xl">
                                <View>
                                    <Text className="font-bold text-slate-800">Spicy Sauce</Text>
                                    <Text className="text-slate-500 text-xs">₱150.00</Text>
                                </View>
                                <View className="flex-row items-center space-x-3 bg-white rounded-lg border border-slate-200 p-1">
                                    <TouchableOpacity className="p-1"><Minus size={16} color="black" /></TouchableOpacity>
                                    <Text className="font-bold w-6 text-center">2</Text>
                                    <TouchableOpacity className="p-1"><Plus size={16} color="black" /></TouchableOpacity>
                                </View>
                                <Text className="font-bold text-slate-900 text-lg">₱300</Text>
                            </View>

                            {/* Payment Details */}
                            <View className="mb-4 mt-2">
                                <Text className="text-slate-900 font-bold mb-3 text-lg">Payment</Text>

                                <View className="flex-row justify-between mb-2">
                                    <Text className="text-slate-600">Subtotal</Text>
                                    <Text className="font-bold text-slate-900">₱300.00</Text>
                                </View>
                                <View className="flex-row justify-between mb-4">
                                    <Text className="text-slate-600">Discount</Text>
                                    <Text className="font-bold text-green-600">-₱0.00</Text>
                                </View>

                                <View className="flex-row justify-between border-t border-slate-200 pt-3 mb-4">
                                    <Text className="text-slate-900 font-bold text-xl">Total</Text>
                                    <Text className="font-bold text-blue-600 text-2xl">₱300.00</Text>
                                </View>
                            </View>

                            <View className="mb-6">
                                <Text className="text-slate-600 mb-2 font-medium">Payment Status</Text>
                                <View className="flex-row space-x-2">
                                    <TouchableOpacity className="bg-blue-600 px-4 py-2 rounded-lg"><Text className="text-white font-bold">Paid</Text></TouchableOpacity>
                                    <TouchableOpacity className="bg-slate-100 px-4 py-2 rounded-lg"><Text className="text-slate-600 font-bold">Unpaid</Text></TouchableOpacity>
                                    <TouchableOpacity className="bg-slate-100 px-4 py-2 rounded-lg"><Text className="text-slate-600 font-bold">50% DP</Text></TouchableOpacity>
                                </View>
                            </View>

                            <TouchableOpacity className="bg-blue-600 p-4 rounded-xl items-center mb-10">
                                <Text className="text-white font-bold text-lg">Confirm Order</Text>
                            </TouchableOpacity>
                        </ScrollView>
                    </View>
                </View>
            </Modal>

            {/* Bad Unit Modal */}
            <Modal animationType="slide" transparent={true} visible={badUnitVisible} onRequestClose={() => setBadUnitVisible(false)}>
                <View className="flex-1 justify-center items-center bg-black/50 p-5">
                    <View className="bg-white p-5 rounded-2xl w-full">
                        <Text className="text-xl font-bold text-red-600 mb-4">Report Bad Unit</Text>

                        <View className="mb-3">
                            <Text className="text-slate-600 mb-1 font-medium">Select Product</Text>
                            <TextInput className="bg-slate-50 border border-slate-200 rounded-xl p-3" placeholder="Product..." />
                        </View>
                        <View className="mb-3">
                            <Text className="text-slate-600 mb-1 font-medium">Quantity</Text>
                            <TextInput className="bg-slate-50 border border-slate-200 rounded-xl p-3" placeholder="Qty" keyboardType="numeric" />
                        </View>
                        <View className="mb-4">
                            <Text className="text-slate-600 mb-1 font-medium">Reason / Note</Text>
                            <TextInput className="bg-slate-50 border border-slate-200 rounded-xl p-3" placeholder="Reason..." />
                        </View>

                        <View className="flex-row justify-end space-x-3 gap-2">
                            <TouchableOpacity onPress={() => setBadUnitVisible(false)} className="px-4 py-2 rounded-lg bg-slate-100">
                                <Text className="text-slate-600 font-bold">Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => setBadUnitVisible(false)} className="px-4 py-2 rounded-lg bg-red-600">
                                <Text className="text-white font-bold">Report Loss</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}
