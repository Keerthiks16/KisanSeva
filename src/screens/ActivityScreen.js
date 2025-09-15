import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Dummy Data
const crops = [
  {
    name: "Wheat",
    description:
      "Maximize wheat production with soil analysis and weather predictions.",
    bgColor: "bg-green-500",
  },
  {
    name: "Corn",
    description:
      "Maximize corn yield with precision irrigation and nutrient management.",
    bgColor: "bg-orange-400",
  },
  {
    name: "Rice",
    description: "Enhance rice cultivation with water management insights.",
    bgColor: "bg-green-500",
  },
  {
    name: "Tomatoes",
    description: "Enhance tomato growth with nutrient management suggestions.",
    bgColor: "bg-red-500",
  },
];

const testimonials = [
  {
    name: "Ravi Kumar",
    quote:
      "Using this platform increased my seasonal yield by 30% while reducing water usage!",
    image:
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=500&auto=format&fit=crop&q=60",
  },
  {
    name: "Sunita Devi",
    quote:
      "The pest detection feature saved my entire crop. I am grateful for this technology.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60",
  },
];

export default function ActivityScreen() {
  return (
    <SafeAreaView className="flex-1 bg-green-50">
      <ScrollView>
        <View className="p-5">
          {/* Header */}
          <Text className="text-3xl font-bold text-slate-800">
            Optimize Your Crops
          </Text>
          <Text className="text-base text-slate-500 mt-1 mb-6">
            Get personalized recommendations for different crop types and
            growing conditions.
          </Text>

          {/* Crop Cards */}
          {crops.map((crop) => (
            <CropCard
              key={crop.name}
              title={crop.name}
              description={crop.description}
              bgColor={crop.bgColor}
              onPress={() => console.log(`View ${crop.name}`)}
            />
          ))}
        </View>

        {/* Stats Section */}
        <View className="bg-white rounded-xl p-6 mx-5 my-8 items-center shadow-sm">
          <StatItem value="25%" label="Average Yield Increase" />
          <StatItem value="10K+" label="Farmers Helped" />
          <StatItem value="95%" label="Accurate Pest Detection" />
          <StatItem
            value="50+"
            label="Local Languages Supported"
            isLast={true}
          />
        </View>

        {/* Success Stories Section */}
        <View className="px-5 mb-10">
          <Text className="text-3xl font-bold text-slate-800">
            Farmers Success Stories
          </Text>
          <Text className="text-base text-slate-500 mt-1 mb-6">
            Hear how our AI-driven solutions have transformed agriculture for
            farmers across regions.
          </Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20 }}
        >
          {testimonials.map((item, index) => (
            <TestimonialCard
              key={index}
              quote={item.quote}
              userName={item.name}
              imageUri={item.image}
            />
          ))}
        </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
}

// Reusable Components

const CropCard = ({ title, description, bgColor, onPress }) => (
  <View className={`${bgColor} rounded-xl p-6 mb-4 shadow-md`}>
    <View className="items-center mb-4">
      {/* Sprout Icon Placeholder */}
      <View className="bg-white/30 p-3 rounded-full">
        <Text className="text-4xl">🌱</Text>
      </View>
    </View>
    <Text className="text-white text-2xl font-bold text-center">{title}</Text>
    <Text className="text-white/90 text-center my-2">{description}</Text>
    <TouchableOpacity
      className="bg-green-700 py-3 px-5 rounded-lg mt-4 self-center"
      onPress={onPress}
    >
      <Text className="text-white font-bold text-base">
        View Recommendations
      </Text>
    </TouchableOpacity>
  </View>
);

const StatItem = ({ value, label, isLast = false }) => (
  <View className={`items-center ${!isLast ? "mb-4" : ""}`}>
    <Text className="text-green-600 text-3xl font-bold">{value}</Text>
    <Text className="text-slate-500 text-sm">{label}</Text>
  </View>
);

const TestimonialCard = ({ quote, userName, imageUri }) => (
  <View className="bg-white rounded-xl p-5 mr-4 w-72 shadow-sm">
    <Text className="text-slate-600 italic mb-4">"{quote}"</Text>
    <View className="flex-row items-center">
      <Image
        source={{ uri: imageUri }}
        className="w-10 h-10 rounded-full mr-3"
      />
      <Text className="text-slate-800 font-bold">{userName}</Text>
    </View>
  </View>
);
