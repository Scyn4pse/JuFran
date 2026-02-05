import { View, Text, Image } from 'react-native';
import { Tag } from 'lucide-react-native';

type ProductCardProps = {
    name: string;
    category: string;
    ingredients: string[];
    price?: string;
};

export function ProductCard({ name, category, ingredients, price }: ProductCardProps) {
    return (
        <View className="bg-white p-0 rounded-2xl shadow-sm border border-slate-100 mb-4 overflow-hidden w-[48%] self-start">
            {/* Image Placeholder */}
            <View className="h-32 bg-slate-200 w-full items-center justify-center">
                <Text className="text-slate-400 font-bold">IMAGE</Text>
            </View>

            <View className="p-3">
                <View className="flex-row justify-between items-start mb-1">
                    <Text className="text-slate-900 font-bold text-base flex-1 mr-1" numberOfLines={1}>{name}</Text>
                </View>
                <Text className="text-slate-500 text-xs mb-2">{category}</Text>

                <View className="flex-row flex-wrap gap-1 mb-3">
                    {ingredients.slice(0, 2).map((ing, i) => (
                        <View key={i} className="bg-slate-100 px-1.5 py-0.5 rounded-md">
                            <Text className="text-slate-600 text-[10px]">{ing}</Text>
                        </View>
                    ))}
                    {ingredients.length > 2 && (
                        <View className="bg-slate-100 px-1.5 py-0.5 rounded-md">
                            <Text className="text-slate-600 text-[10px]">+{ingredients.length - 2}</Text>
                        </View>
                    )}
                </View>

                <View className="flex-row justify-between items-center mt-auto">
                    {price ? (
                        <Text className="text-blue-600 font-bold text-lg">{price}</Text>
                    ) : (
                        <View className="bg-red-100 px-2 py-1 rounded-md">
                            <Text className="text-red-700 text-[10px] font-bold">No Price</Text>
                        </View>
                    )}
                </View>
            </View>
        </View>
    );
}
