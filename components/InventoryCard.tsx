import { View, Text, Image } from 'react-native';
import { Package, Calendar, Tag } from 'lucide-react-native';

type IngredientCardProps = {
    name: string;
    quantity: string;
    unit: string;
    category: string;
    supplier: string;
    expiry: string;
    isLowStock?: boolean;
    isExpiringSoon?: boolean;
};

export function IngredientCard({ name, quantity, unit, category, supplier, expiry, isLowStock, isExpiringSoon }: IngredientCardProps) {
    return (
        <View className="bg-white p-3 rounded-xl shadow-sm border border-slate-100 mb-3 flex-row">
            {/* Thumbnail */}
            <View className="w-16 h-16 bg-slate-100 rounded-lg items-center justify-center mr-3">
                <Package size={24} color="#94a3b8" />
            </View>

            {/* Details */}
            <View className="flex-1">
                <View className="flex-row justify-between items-start">
                    <Text className="text-slate-900 font-bold text-base mb-1">{name}</Text>
                    {isLowStock && (
                        <View className="bg-red-100 px-2 py-0.5 rounded-md">
                            <Text className="text-red-600 text-[10px] font-bold">Low Stock</Text>
                        </View>
                    )}
                </View>

                <Text className="text-slate-500 text-xs mb-2">Category: {category} • {supplier}</Text>

                <View className="flex-row justify-between items-center mt-1">
                    <Text className="text-slate-800 font-bold text-lg">{quantity} <Text className="text-sm text-slate-500 font-normal">{unit}</Text></Text>

                    <View className={`flex-row items-center px-2 py-1 rounded-md ${isExpiringSoon ? 'bg-orange-100' : 'bg-slate-50'}`}>
                        <Calendar size={12} color={isExpiringSoon ? '#ea580c' : '#64748b'} />
                        <Text className={`text-[10px] ml-1 ${isExpiringSoon ? 'text-orange-700 font-bold' : 'text-slate-500'}`}>Exp: {expiry}</Text>
                    </View>
                </View>
            </View>
        </View>
    );
}
