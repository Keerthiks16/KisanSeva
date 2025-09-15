import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Reusable Components
const AgriculturalCard = ({ title, icon, description, onPress }) => (
  <TouchableOpacity style={styles.agriCard} onPress={onPress}>
    <View style={styles.agriCardIconContainer}>
      <Text style={styles.agriCardIcon}>{icon}</Text>
    </View>
    <View style={styles.agriCardTextContainer}>
      <Text style={styles.agriCardTitle}>{title}</Text>
      <Text style={styles.agriCardDesc}>{description}</Text>
    </View>
  </TouchableOpacity>
);

const OptimizeCropButton = ({ title, icon, bgColor, onPress }) => (
  <TouchableOpacity
    style={[styles.optimizeButton, { backgroundColor: bgColor }]}
    onPress={onPress}
  >
    <Text style={styles.optimizeIcon}>{icon}</Text>
    <Text style={styles.optimizeTitle}>{title}</Text>
  </TouchableOpacity>
);

const SmallStatCard = ({ label, value, icon }) => (
  <View style={styles.smallStatCard}>
    <Text style={styles.smallStatIcon}>{icon}</Text>
    <Text style={styles.smallStatLabel}>{label}</Text>
    <Text style={styles.smallStatValue}>{value}</Text>
  </View>
);

const ActivityItem = ({ icon, text, time }) => (
  <View style={styles.activityItem}>
    <Text style={styles.activityIcon}>{icon}</Text>
    <View style={styles.activityTextContainer}>
      <Text style={styles.activityText}>{text}</Text>
      <Text style={styles.activityTime}>{time}</Text>
    </View>
  </View>
);

const TipCard = ({ imageUri, title, onPress }) => (
  <TouchableOpacity style={styles.tipCard} onPress={onPress}>
    <Image
      source={{ uri: imageUri }}
      style={styles.tipCardImage}
      resizeMode="cover"
    />
    <View style={styles.tipCardContent}>
      <Text style={styles.tipCardTitle}>{title}</Text>
    </View>
  </TouchableOpacity>
);

// Main Component
export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <LinearGradient
      colors={["#0A100D", "#042f2b", "#000000"]}
      style={styles.background}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView style={styles.scrollView}>
          {/* Header Section */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>KisanSeva</Text>
            {/* Placeholder for an actual logo or user icon */}
            <View style={styles.userIcon}>
              <Text style={styles.userIconText}>KS</Text>
            </View>
          </View>

          {/* Smart Agriculture Section */}
          <Text style={styles.sectionTitle}>Smart Agriculture</Text>
          <View style={styles.cardContainer}>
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
          <Text style={styles.sectionTitle}>Living Conditions</Text>
          <View style={styles.weatherCard}>
            <Text style={styles.weatherTitle}>Weather Today</Text>
            <View style={styles.weatherContent}>
              {/* Using a placeholder image from Unsplash for demonstration */}
              {/* In a real app, you'd fetch an actual weather icon */}
              <Image
                source={{
                  uri: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2VhdGhlcnxlbnwwfHwwfHw%3D",
                }}
                style={styles.weatherImage}
              />
              <View style={styles.weatherInfo}>
                <Text style={styles.weatherTemp}>28°C</Text>
                <Text style={styles.weatherDesc}>Sunny, 7km/h Wind</Text>
                <Text style={styles.weatherDesc}>Humidity 60%</Text>
              </View>
            </View>
          </View>

          {/* Optimize Your Crops Section */}
          <Text style={styles.sectionTitle}>Optimize your Crops</Text>
          <View style={styles.cardContainer}>
            <OptimizeCropButton
              title="Fertilizer Recommendation"
              icon="🧪"
              bgColor="#16a34a"
              onPress={() => console.log("Fertilizer")}
            />
            <OptimizeCropButton
              title="Pest & Disease Detection"
              icon="🐞"
              bgColor="#fb923c"
              onPress={() => console.log("Pest Detection")}
            />
            <OptimizeCropButton
              title="Crop Yield Prediction"
              icon="📈"
              bgColor="#16a34a"
              onPress={() => console.log("Yield Prediction")}
            />
            <OptimizeCropButton
              title="Market Price Analysis"
              icon="💰"
              bgColor="#ef4444"
              onPress={() => console.log("Market Price")}
            />
          </View>

          {/* Crop Health & Monitoring Section */}
          <Text style={styles.sectionTitle}>Crop Health & Monitoring</Text>
          <View style={styles.smallCardContainer}>
            <SmallStatCard label="Temperature" value="30°C" icon="🌡️" />
            <SmallStatCard label="Moisture" value="65%" icon="💦" />
            <SmallStatCard label="pH Level" value="6.5" icon="🧪" />
            <SmallStatCard label="Nutrients" value="Optimal" icon="✨" />
          </View>

          {/* Recent Activity Section */}
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <View style={styles.cardContainer}>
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
          <Text style={styles.sectionTitle}>Farming Tips</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalScroll}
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
            style={styles.detailsButton}
          >
            <Text style={styles.detailsButtonText}>Go to Details Page</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

// StyleSheet for all components
const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  headerTitle: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
  },
  userIcon: {
    width: 40,
    height: 40,
    backgroundColor: "rgba(34, 197, 94, 0.3)",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  userIconText: {
    color: "white",
    fontSize: 18,
  },
  sectionTitle: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
  },
  cardContainer: {
    marginBottom: 24,
  },
  agriCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(34, 197, 94, 0.1)",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#22c55e",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  agriCardIconContainer: {
    backgroundColor: "rgba(34, 197, 94, 0.2)",
    padding: 12,
    borderRadius: 25,
    marginRight: 16,
  },
  agriCardIcon: {
    fontSize: 28,
  },
  agriCardTextContainer: {
    flex: 1,
  },
  agriCardTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
  agriCardDesc: {
    color: "#bbf7d0",
    fontSize: 14,
  },
  weatherCard: {
    backgroundColor: "rgba(34, 197, 94, 0.1)",
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    shadowColor: "#22c55e",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  weatherTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  weatherContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  weatherImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 16,
  },
  weatherInfo: {
    flex: 1,
  },
  weatherTemp: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
  },
  weatherDesc: {
    color: "#bbf7d0",
    fontSize: 14,
  },
  optimizeButton: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  optimizeIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  optimizeTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  smallCardContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  smallStatCard: {
    width: "48%",
    backgroundColor: "rgba(34, 197, 94, 0.1)",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#22c55e",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  smallStatIcon: {
    fontSize: 28,
    marginBottom: 4,
  },
  smallStatLabel: {
    color: "#bbf7d0",
    fontSize: 12,
  },
  smallStatValue: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(34, 197, 94, 0.1)",
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: "#22c55e",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  activityIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  activityTextContainer: {
    flex: 1,
  },
  activityText: {
    color: "white",
    fontSize: 16,
  },
  activityTime: {
    color: "#bbf7d0",
    fontSize: 12,
  },
  horizontalScroll: {
    marginBottom: 24,
  },
  tipCard: {
    width: 192,
    backgroundColor: "rgba(34, 197, 94, 0.1)",
    borderRadius: 12,
    overflow: "hidden",
    marginRight: 16,
    shadowColor: "#22c55e",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  tipCardImage: {
    width: "100%",
    height: 112,
  },
  tipCardContent: {
    padding: 12,
  },
  tipCardTitle: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  detailsButton: {
    backgroundColor: "#3b82f6",
    padding: 12,
    borderRadius: 8,
    alignSelf: "center",
    marginBottom: 24,
    shadowColor: "#3b82f6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  detailsButtonText: {
    color: "white",
    fontSize: 16,
  },
});
