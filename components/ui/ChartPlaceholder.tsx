import { View, Text } from 'react-native';

type ChartPlaceholderProps = {
    title: string;
    height?: number;
    color?: string;
};

export function ChartPlaceholder({ title, height = 200, color = "bg-blue-50" }: ChartPlaceholderProps) {
    return (
        <View className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 mb-4 w-full">
            <Text className="text-slate-900 text-base font-bold mb-4">{title}</Text>
            <View className={`w-full rounded-xl items-center justify-center ${color}`} style={{ height }}>
                <Text className="text-slate-400 font-medium">Chart Placeholder</Text>
            </View>
        </View>
    );
}
