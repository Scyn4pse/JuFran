import { Tabs } from 'expo-router';
import { LayoutDashboard, Package, Box, ShoppingCart, DollarSign, ListOrdered, Settings } from 'lucide-react-native';

export default function TabLayout() {
    return (
        <Tabs screenOptions={{
            tabBarActiveTintColor: '#2563eb',
            tabBarInactiveTintColor: '#64748b',
            tabBarStyle: { paddingBottom: 5, height: 60 },
            tabBarLabelStyle: { fontSize: 10, paddingBottom: 5 }
        }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Dashboard',
                    tabBarIcon: ({ color }) => <LayoutDashboard size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="inventory"
                options={{
                    title: 'Inventory',
                    tabBarIcon: ({ color }) => <Package size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="products"
                options={{
                    title: 'Products',
                    tabBarIcon: ({ color }) => <Box size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="pos"
                options={{
                    title: 'POS',
                    tabBarIcon: ({ color }) => <ShoppingCart size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="finance"
                options={{
                    title: 'Finance',
                    tabBarIcon: ({ color }) => <DollarSign size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="transactions"
                options={{
                    title: 'Trans.',
                    tabBarIcon: ({ color }) => <ListOrdered size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="masterfiles"
                options={{
                    title: 'Master',
                    tabBarIcon: ({ color }) => <Settings size={24} color={color} />,
                }}
            />
        </Tabs>
    );
}
