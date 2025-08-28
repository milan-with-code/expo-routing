import CustomHeader from "@/components/CustomHeader";
import { Drawer } from "expo-router/drawer";

export default function AppDrawerLayout() {
    return (
        <Drawer
            drawerContent={() => <CustomHeader />}
            screenOptions={{ headerShown: false }}
        >
            <Drawer.Screen name="(tabs)" options={{ drawerLabel: "Main Tabs" }} />
        </Drawer>
    );
}
