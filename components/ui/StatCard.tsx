import { View, Text } from 'react-native';
import { LucideIcon } from 'lucide-react-native';

type StatCardProps = {
    title: string;
    value: string;
    icon: LucideIcon;
    trend?: 'up' | 'down';
    trendValue?: string;
    iconColor?: string;
};

export function StatCard({ title, value, icon: Icon, trend, trendValue, iconColor = "#3b82f6" }: StatCardProps) {
    return (
        <View className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 w-[48%] mb-4">
            <View className="flex-row justify-between items-start mb-3">
                <View className="p-2 rounded-xl bg-slate-50">
                    <Icon size={20} color={iconColor} />
                </View>
                {trend && (
                    <View className={`flex-row items-center px-1.5 py-0.5 rounded-full ${trend === 'up' ? 'bg-green-100' : 'bg-red-100'}`}>
                        <Text className={`text-[10px] font-bold ${trend === 'up' ? 'text-green-700' : 'text-red-700'}`}>
                            {trend === 'up' ? '↑' : '↓'} {trendValue}
                        </Text>
                    </View>
                )}
            </View>
            <Text className="text-slate-500 text-xs font-medium mb-1">{title}</Text>
            <Text className="text-xl font-bold text-slate-900 leading-tight">{value}</Text>
        </View>
    );
}
