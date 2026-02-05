import { ScrollView, View, Text, StatusBar } from 'react-native';
import { StatCard } from '../../components/ui/StatCard';
import { ChartPlaceholder } from '../../components/ui/ChartPlaceholder';
import { DollarSign, TrendingUp, AlertTriangle, ShoppingBag, Users, Package, Activity } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DashboardScreen() {
    return (
        <SafeAreaView className="flex-1 bg-slate-50" edges={['top']}>
            <StatusBar barStyle="dark-content" />
            <ScrollView contentContainerStyle={{ padding: 20 }}>
                {/* Header */}
                <View className="flex-row justify-between items-center mb-6">
                    <View>
                        <Text className="text-2xl font-bold text-slate-900">Dashboard</Text>
                        <Text className="text-slate-500">Overview of your business</Text>
                    </View>
                    <View className="bg-white p-2 rounded-full border border-slate-100">
                        <Activity size={24} color="#3b82f6" />
                    </View>
                </View>

                {/* Key Metrics Row 1 */}
                <View className="flex-row flex-wrap justify-between">
                    <StatCard
                        title="Total Sales"
                        value="₱124,500"
                        icon={DollarSign}
                        trend="up"
                        trendValue="12%"
                        iconColor="#10b981"
                    />
                    <StatCard
                        title="Net Profit"
                        value="₱45,200"
                        icon={TrendingUp}
                        trend="up"
                        trendValue="8%"
                        iconColor="#3b82f6"
                    />
                    <StatCard
                        title="Expenses"
                        value="₱79,300"
                        icon={ShoppingBag}
                        trend="down"
                        trendValue="4%"
                        iconColor="#f59e0b"
                    />
                    <StatCard
                        title="Returns / Bad"
                        value="₱1,200"
                        icon={AlertTriangle}
                        trend="down"
                        trendValue="2%"
                        iconColor="#ef4444"
                    />
                </View>

                {/* Charts */}
                <ChartPlaceholder title="Sales vs Expenses" height={220} color="bg-indigo-50" />

                {/* Secondary Metrics */}
                <View className="flex-row flex-wrap justify-between mt-2">
                    <StatCard
                        title="Total Orders"
                        value="342"
                        icon={ShoppingBag}
                        iconColor="#8b5cf6"
                    />
                    <StatCard
                        title="Customers"
                        value="1,205"
                        icon={Users}
                        trend="up"
                        trendValue="15%"
                        iconColor="#ec4899"
                    />
                </View>

                {/* Top Product Categories */}
                <ChartPlaceholder title="Top Product Categories" height={200} color="bg-emerald-50" />

                {/* Low Stock Alerts */}
                <View className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 mb-6">
                    <View className="flex-row items-center mb-4">
                        <AlertTriangle size={20} color="#f59e0b" />
                        <Text className="text-slate-900 text-lg font-bold ml-2">Low Stock Alerts</Text>
                    </View>
                    <View className="space-y-3">
                        <View className="flex-row justify-between items-center border-b border-slate-50 pb-2">
                            <Text className="text-slate-700 font-medium">Spicy Sauce 200ml</Text>
                            <Text className="text-red-500 font-bold">5 units left</Text>
                        </View>
                        <View className="flex-row justify-between items-center border-b border-slate-50 pb-2">
                            <Text className="text-slate-700 font-medium">Garlic Powder</Text>
                            <Text className="text-red-500 font-bold">2 kg left</Text>
                        </View>
                        <View className="flex-row justify-between items-center">
                            <Text className="text-slate-700 font-medium">Bottle Caps</Text>
                            <Text className="text-orange-500 font-bold">50 units left</Text>
                        </View>
                    </View>
                </View>

                <View className="h-20" />
            </ScrollView>
        </SafeAreaView>
    );
}
