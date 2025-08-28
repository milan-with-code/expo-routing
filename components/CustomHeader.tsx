import { Ionicons } from "@expo/vector-icons";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import { Text, TouchableOpacity, View } from "react-native";

export default function CustomHeader({ title = "Milan" }) {
    const navigation = useNavigation();

    return (
        <View
            style={{
                height: 60,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingHorizontal: 15,
                backgroundColor: "#6200ee",
            }}
        >
            <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}>
                <Ionicons name="menu" size={26} color="#fff" />
            </TouchableOpacity>

            <Text style={{ color: "#fff", fontSize: 18, fontWeight: "bold" }}>{title}</Text>

            <View style={{ flexDirection: "row", gap: 15 }}>
                <TouchableOpacity onPress={() => console.log("Notifications pressed")}>
                    <Ionicons name="notifications-outline" size={24} color="#fff" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => console.log("Profile pressed")}>
                    <Ionicons name="person-circle-outline" size={26} color="#fff" />
                </TouchableOpacity>
            </View>
        </View>
    );
}
