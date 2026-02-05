import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput, FlatList, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, X, Search, ArrowUpRight, ArrowDownLeft } from 'lucide-react-native';

const MOCK_TRANSACTIONS = [
    { id: '1', type: 'Income', title: 'Sales Order #1001', date: 'Oct 24, 2023', amount: '₱450.00' },
    { id: '2', type: 'Expense', title: 'Grocery Run (Ingredients)', date: 'Oct 23, 2023', amount: '₱2,150.00' },
    { id: '3', type: 'Income', title: 'Sales Order #1000', date: 'Oct 23, 2023', amount: '₱320.00' },
    { id: '4', type: 'Expense', title: 'Gasoline', date: 'Oct 22, 2023', amount: '₱500.00' },
    { id: '5', type: 'Income', title: 'Sales Order #999', date: 'Oct 22, 2023', amount: '₱1,200.00' },
];

export default function TransactionsScreen() {
    const [modalVisible, setModalVisible] = useState(false);
    const [activeTab, setActiveTab] = useState('All');

    return (
        <SafeAreaView className="flex-1 bg-slate-50" edges={['top']}>
            <StatusBar barStyle="dark-content" />
            <View className="flex-1 px-5 pt-2">
                {/* Header */}
                <View className="flex-row justify-between items-center mb-4">
                    <Text className="text-2xl font-bold text-slate-900">Transactions</Text>
                    <TouchableOpacity onPress={() => setModalVisible(true)} className="bg-blue-600 p-2 rounded-full shadow-sm">
                        <Plus color="white" size={24} />
                    </TouchableOpacity>
                </View>

                {/* Tabs */}
                <View className="flex-row p-1 bg-slate-200 rounded-xl mb-4">
                    {['All', 'Income', 'Expenses'].map(tab => (
                        <TouchableOpacity
                            key={tab}
                            onPress={() => setActiveTab(tab)}
                            className={`flex-1 py-2 items-center rounded-lg ${activeTab === tab ? 'bg-white shadow-sm' : ''}`}
                        >
                            <Text className={`font-bold ${activeTab === tab ? 'text-slate-900' : 'text-slate-500'}`}>{tab}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* List */}
                <FlatList
                    data={MOCK_TRANSACTIONS.filter(t => activeTab === 'All' || (activeTab === 'Income' && t.type === 'Income') || (activeTab === 'Expenses' && t.type === 'Expense'))}
                    keyExtractor={item => item.id}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 80 }}
                    renderItem={({ item }) => (
                        <View className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 mb-3 flex-row items-center justify-between">
                            <View className="flex-row items-center gap-3">
                                <View className={`p-3 rounded-full ${item.type === 'Income' ? 'bg-green-100' : 'bg-red-100'}`}>
                                    {item.type === 'Income' ? <ArrowDownLeft size={20} color="#15803d" /> : <ArrowUpRight size={20} color="#b91c1c" />}
                                </View>
                                <View>
                                    <Text className="text-slate-900 font-bold text-base">{item.title}</Text>
                                    <Text className="text-slate-500 text-xs">{item.date}</Text>
                                </View>
                            </View>
                            <Text className={`font-bold text-lg ${item.type === 'Income' ? 'text-green-600' : 'text-slate-900'}`}>
                                {item.type === 'Income' ? '+' : '-'}{item.amount}
                            </Text>
                        </View>
                    )}
                />
            </View>

            {/* Add Transaction/Expense Modal */}
            <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
                <View className="flex-1 justify-end bg-black/50">
                    <View className="bg-white rounded-t-3xl p-5 h-[80%]">
                        <View className="flex-row justify-between items-center mb-6">
                            <Text className="text-xl font-bold text-slate-900">Add Transaction</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)} className="bg-slate-100 p-2 rounded-full">
                                <X size={20} color="#64748b" />
                            </TouchableOpacity>
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}>
                            <View className="mb-4">
                                <Text className="text-slate-600 mb-2 font-medium">Type</Text>
                                <View className="flex-row space-x-3 gap-3">
                                    <TouchableOpacity className="flex-1 bg-red-100 py-3 rounded-xl items-center border border-red-200">
                                        <Text className="text-red-700 font-bold">Expense</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity className="flex-1 bg-slate-100 py-3 rounded-xl items-center">
                                        <Text className="text-slate-600 font-bold">Income</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>

                            <View className="mb-4">
                                <Text className="text-slate-600 mb-2 font-medium">Description</Text>
                                <TextInput className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-base" placeholder="e.g. Grocery Run" />
                            </View>

                            <View className="mb-4">
                                <Text className="text-slate-600 mb-2 font-medium">Amount</Text>
                                <TextInput className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-base" placeholder="₱ 0.00" keyboardType="numeric" />
                            </View>

                            <View className="mb-4">
                                <Text className="text-slate-600 mb-2 font-medium">Date</Text>
                                <TextInput className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-base" placeholder="Select Date" />
                            </View>

                            <View className="mb-4">
                                <Text className="text-slate-600 mb-2 font-medium">Notes</Text>
                                <TextInput className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-base h-24" placeholder="Additional details..." multilinetextAlignVertical="top" />
                            </View>

                            <TouchableOpacity className="bg-blue-600 p-4 rounded-xl mt-4 items-center mb-10">
                                <Text className="text-white font-bold text-lg">Save Transaction</Text>
                            </TouchableOpacity>
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}
