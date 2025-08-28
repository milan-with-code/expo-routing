import DrawerToggle from "@/components/DrawerToggle";
import { Drawer } from "expo-router/drawer";

export default function AppDrawerLayout() {
    return (
        <Drawer
            screenOptions={{
                headerLeft: () => <DrawerToggle />,
            }}
        >
            <Drawer.Screen name="(tabs)" options={{ drawerLabel: "Main Tabs" }} />
        </Drawer>
    );
}
