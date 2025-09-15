import { useNavigation } from "@react-navigation/native";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
// You might need to install expo-image if using Image directly with network URLs
// npx expo install expo-image

// Dummy icons - In a real app, you'd use a dedicated icon library like @expo/vector-icons
// For this prototype, we'll just use text placeholders or simple emojis.
const Icon = ({ name, color = "text-green-500", size = "text-2xl" }) => (
  <Text className={`${color} ${size} text-center`}>{name}</Text>
);

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView className="flex-1 bg-green-900">
      <ScrollView className="flex-1 p-4">
        {/* Header Section */}
        <View className="flex-row items-center justify-between mb-6">
          <Text className="text-white text-3xl font-bold">KisanSeva</Text>
          {/* Placeholder for an actual logo or user icon */}
          <View className="w-10 h-10 bg-green-700 rounded-full items-center justify-center">
            <Text className="text-white text-lg">KS</Text>
          </View>
        </View>

        {/* Smart Agriculture Section */}
        <Text className="text-white text-2xl font-bold mb-4">
          Smart Agriculture
        </Text>
        <View className="mb-6">
          <AgriculturalCard
            title="Soil Health"
            icon="🌱"
            description="Monitor soil nutrient levels."
            onPress={() => console.log("Go to Soil Health")}
          />
          <AgriculturalCard
            title="Crop Management"
            icon="🌾"
            description="Track crop growth stages."
            onPress={() => console.log("Go to Crop Management")}
          />
          <AgriculturalCard
            title="Water Management"
            icon="💧"
            description="Optimize irrigation schedules."
            onPress={() => console.log("Go to Water Management")}
          />
        </View>

        {/* Living Conditions Section */}
        <Text className="text-white text-2xl font-bold mb-4">
          Living Conditions
        </Text>
        <View className="bg-green-700 rounded-lg p-4 mb-6">
          <Text className="text-white text-lg font-semibold mb-2">
            Weather Today
          </Text>
          <View className="flex-row items-center justify-between">
            {/* Using a placeholder image from Unsplash for demonstration */}
            {/* In a real app, you'd fetch an actual weather icon */}
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2VhdGhlcnxlbnwwfHwwfHw%3D",
              }}
              className="w-20 h-20 rounded-md mr-4"
            />
            <View className="flex-1">
              <Text className="text-white text-3xl font-bold">28°C</Text>
              <Text className="text-green-200">Sunny, 7km/h Wind</Text>
              <Text className="text-green-200">Humidity 60%</Text>
            </View>
          </View>
        </View>

        {/* Optimize Your Crops Section */}
        <Text className="text-white text-2xl font-bold mb-4">
          Optimize your Crops
        </Text>
        <View className="mb-6">
          <OptimizeCropButton
            title="Fertilizer Recommendation"
            icon="🧪"
            bgColor="bg-green-500"
            onPress={() => console.log("Fertilizer")}
          />
          <OptimizeCropButton
            title="Pest & Disease Detection"
            icon="🐞"
            bgColor="bg-orange-500"
            onPress={() => console.log("Pest Detection")}
          />
          <OptimizeCropButton
            title="Crop Yield Prediction"
            icon="📈"
            bgColor="bg-green-500"
            onPress={() => console.log("Yield Prediction")}
          />
          <OptimizeCropButton
            title="Market Price Analysis"
            icon="💰"
            bgColor="bg-red-500"
            onPress={() => console.log("Market Price")}
          />
        </View>

        {/* Crop Health & Monitoring Section */}
        <Text className="text-white text-2xl font-bold mb-4">
          Crop Health & Monitoring
        </Text>
        <View className="flex-row flex-wrap justify-between mb-6">
          <SmallStatCard label="Temperature" value="30°C" icon="🌡️" />
          <SmallStatCard label="Moisture" value="65%" icon="💦" />
          <SmallStatCard label="pH Level" value="6.5" icon="🧪" />
          <SmallStatCard label="Nutrients" value="Optimal" icon="✨" />
        </View>

        {/* Recent Activity Section */}
        <Text className="text-white text-2xl font-bold mb-4">
          Recent Activity
        </Text>
        <View className="mb-6">
          <ActivityItem
            icon="✅"
            text="Irrigation cycle completed for Wheat field."
            time="10 min ago"
          />
          <ActivityItem
            icon="⚠️"
            text="Pest alert detected in Corn field. Check now!"
            time="30 min ago"
          />
        </View>

        {/* Farming Tips Section (Horizontal Scroll) */}
        <Text className="text-white text-2xl font-bold mb-4">Farming Tips</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mb-8"
        >
          <TipCard
            imageUri="https://images.unsplash.com/photo-1596207851137-ea76a086a02b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNyb3BzfGVufDB8fDB8fHww"
            title="Best Practices for Rice Cultivation"
            onPress={() => console.log("Tip 1")}
          />
          <TipCard
            imageUri="https://images.unsplash.com/photo-1517409477810-77114c6e94e4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fGNyb3BzfGVufDB8fDB8fHww"
            title="Seasonal Crop Planning"
            onPress={() => console.log("Tip 2")}
          />
          <TipCard
            imageUri="https://images.unsplash.com/photo-1555776077-d359695b28d7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDF8fGNyb3BzfGVufDB8fDB8fHww"
            title="Dealing with Common Pests"
            onPress={() => console.log("Tip 3")}
          />
        </ScrollView>

        {/* This is just a placeholder for the original "Go to Details" button,
            you can remove or integrate it as needed */}
        <TouchableOpacity
          onPress={() => navigation.navigate("Details")}
          className="bg-blue-500 p-3 rounded-lg self-center mb-6"
        >
          <Text className="text-white text-lg">Go to Details Page</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// Reusable Components (defined below HomeScreen for clarity)

const AgriculturalCard = ({ title, icon, description, onPress }) => (
  <TouchableOpacity
    className="flex-row items-center bg-green-700 p-4 rounded-lg mb-3 shadow-md"
    onPress={onPress}
  >
    <View className="bg-green-800 p-3 rounded-full mr-4">
      <Text className="text-3xl">{icon}</Text>
    </View>
    <View className="flex-1">
      <Text className="text-white text-lg font-semibold">{title}</Text>
      <Text className="text-green-200 text-sm">{description}</Text>
    </View>
  </TouchableOpacity>
);

const OptimizeCropButton = ({ title, icon, bgColor, onPress }) => (
  <TouchableOpacity
    className={`${bgColor} p-4 rounded-lg mb-3 flex-row items-center justify-center shadow-md`}
    onPress={onPress}
  >
    <Text className="text-3xl mr-3">{icon}</Text>
    <Text className="text-white text-xl font-bold">{title}</Text>
  </TouchableOpacity>
);

const SmallStatCard = ({ label, value, icon }) => (
  <View className="w-[48%] bg-green-700 p-3 rounded-lg mb-3 items-center justify-center shadow-md">
    <Text className="text-3xl mb-1">{icon}</Text>
    <Text className="text-green-200 text-xs">{label}</Text>
    <Text className="text-white text-lg font-bold">{value}</Text>
  </View>
);

const ActivityItem = ({ icon, text, time }) => (
  <View className="flex-row items-center bg-green-700 p-3 rounded-lg mb-2 shadow-md">
    <Text className="text-xl mr-3">{icon}</Text>
    <View className="flex-1">
      <Text className="text-white text-base">{text}</Text>
      <Text className="text-green-300 text-xs">{time}</Text>
    </View>
  </View>
);

const TipCard = ({ imageUri, title, onPress }) => (
  <TouchableOpacity
    className="w-48 bg-green-700 rounded-lg overflow-hidden mr-4 shadow-md"
    onPress={onPress}
  >
    <Image
      source={{ uri: imageUri }}
      className="w-full h-28"
      resizeMode="cover"
    />
    <View className="p-3">
      <Text className="text-white text-base font-semibold">{title}</Text>
    </View>
  </TouchableOpacity>
);
