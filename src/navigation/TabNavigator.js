import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";

// Import an icon library
import { Ionicons } from "@expo/vector-icons";
import ActivityScreen from "../screens/ActivityScreen";
import AnalyticsScreen from "../screens/AnalyticsScreen";
import CropStressMapperScreen from "../screens/CropStressMapperScreen";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        // Style for the entire tab bar
        tabBarStyle: {
          backgroundColor: "#052e16", // A very dark green from your theme (green-950)
          borderTopColor: "#166534", // A slightly lighter green for the border (green-700)
          borderTopWidth: 1,
          height: 60, // A bit more height for a modern feel
          paddingBottom: 5,
        },
        // Color for the active tab's icon and label
        tabBarActiveTintColor: "#4ade80", // A bright, vibrant green (green-400)
        // Color for inactive tabs
        tabBarInactiveTintColor: "#a3a3a3", // A neutral gray color (neutral-400)

        // Function to set the icon for each tab
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Activity") {
            iconName = focused ? "newspaper" : "newspaper-outline";
          } else if (route.name === "Analytics") {
            iconName = focused ? "search" : "search-outline";
          } else if (route.name === "Settings") {
            iconName = focused ? "settings" : "settings-outline";
          }

          // You can return any component that you like here!
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Activity" component={ActivityScreen} />
      <Tab.Screen name="Analytics" component={AnalyticsScreen} />
      <Tab.Screen name="Settings" component={CropStressMapperScreen} />
    </Tab.Navigator>
  );
}
