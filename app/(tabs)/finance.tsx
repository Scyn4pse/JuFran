import { ScrollView, View, Text, StatusBar } from 'react-native';
import { StatCard } from '../../components/ui/StatCard';
import { ChartPlaceholder } from '../../components/ui/ChartPlaceholder';
import { Sparkles } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function FinanceScreen() {
    return (
        <SafeAreaView className="flex-1 bg-slate-50" edges={['top']}>
            <StatusBar barStyle="dark-content" />
            <ScrollView contentContainerStyle={{ padding: 20 }}>
                <Text className="text-2xl font-bold text-slate-900 mb-6">Financial Overview</Text>

                {/* AI Insight Card */}
                <View className="bg-white p-4 rounded-2xl shadow-sm border border-indigo-100 mb-6 overflow-hidden relative">
                    <View className="flex-row items-start space-x-3 gap-3">
                        <View className="bg-indigo-50 p-2 rounded-full">
                            <Sparkles size={24} color="#6366f1" />
                        </View>
                        <View className="flex-1">
                            <Text className="text-indigo-900 font-bold text-lg mb-1">AI Insight</Text>
                            <Text className="text-slate-600 leading-5">Based on your sales velocity, consider raising the price of "Spicy Sauce" by 5% to maximize profit margins without affecting demand.</Text>
                        </View>
                    </View>
                </View>

                {/* Charts */}
                <ChartPlaceholder title="Net Sales Trend" height={220} color="bg-blue-50" />

                <View className="flex-row flex-wrap justify-between mt-4">
                    {/* Reusing StatCard or custom widgets */}
                    <View className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 w-[48%] mb-4">
                        <Text className="text-slate-500 text-xs font-medium mb-1">Gross Profit</Text>
                        <Text className="text-xl font-bold text-green-600">₱85,400</Text>
                        <Text className="text-slate-400 text-xs mt-1">+12% vs last month</Text>
                    </View>
                    <View className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 w-[48%] mb-4">
                        <Text className="text-slate-500 text-xs font-medium mb-1">Net Profit</Text>
                        <Text className="text-xl font-bold text-blue-600">₱45,200</Text>
                        <Text className="text-slate-400 text-xs mt-1">+8% vs last month</Text>
                    </View>
                </View>

                <ChartPlaceholder title="Profit & Loss Breakdown" height={250} color="bg-orange-50" />

                <View className="h-20" />
            </ScrollView>
        </SafeAreaView>
    );
}
