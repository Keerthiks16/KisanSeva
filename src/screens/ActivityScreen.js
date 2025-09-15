import { MaterialCommunityIcons } from "@expo/vector-icons";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Dummy Data - Updated with icon names
const crops = [
  {
    name: "Wheat",
    description: "Maximize production with soil and weather data.",
    icon: "wheat",
  },
  {
    name: "Corn",
    description: "Precision irrigation and nutrient management.",
    icon: "corn",
  },
  {
    name: "Rice",
    description: "Enhance cultivation with water insights.",
    icon: "barley", // Using barley as a substitute for rice
  },
  {
    name: "Tomatoes",
    description: "Improve growth with nutrient suggestions.",
    icon: "food-apple-outline", // Using apple as a substitute
  },
];

const testimonials = [
  {
    name: "Ravi Kumar",
    quote:
      "Using this platform increased my seasonal yield by 30% while reducing water usage!",
    image:
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=500&auto-format&fit=crop&q=60",
  },
  {
    name: "Sunita Devi",
    quote:
      "The pest detection feature saved my entire crop. I am grateful for this technology.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto-format&fit=crop&q=60",
  },
];

export default function ActivityScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Header Image */}
        <View style={styles.headerImageContainer}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=500&auto-format&fit=crop&q=60",
            }}
            style={styles.headerImage}
            resizeMode="cover"
          />
          <View style={styles.headerImageOverlay}>
            <Text style={styles.headerImageText}>
              The Future of Farming is Here
            </Text>
          </View>
        </View>

        <View style={styles.contentContainer}>
          {/* Main Content Header */}
          <Text style={styles.title}>Optimize Your Crops</Text>
          <Text style={styles.subtitle}>
            Get personalized recommendations for different crop types and
            growing conditions.
          </Text>

          {/* Crop Cards */}
          <View style={styles.cropCardsContainer}>
            {crops.map((crop) => (
              <CropCard
                key={crop.name}
                title={crop.name}
                description={crop.description}
                icon={crop.icon}
                onPress={() => console.log(`View ${crop.name}`)}
              />
            ))}
          </View>
        </View>

        {/* Stats Section */}
        <View style={styles.statsContainer}>
          <View style={styles.statsRow}>
            <StatItem value="25%" label="Yield Increase" />
            <StatItem value="10K+" label="Farmers Helped" />
          </View>
          <View style={[styles.statsRow, { marginTop: 24 }]}>
            <StatItem value="95%" label="Pest Detection" />
            <StatItem value="50+" label="Languages" />
          </View>
        </View>

        {/* Success Stories Section */}
        <View style={styles.successStoriesContainer}>
          <Text style={styles.title}>Farmers Success Stories</Text>
          <Text style={styles.subtitleNoMargin}>
            Hear how our AI-driven solutions have transformed agriculture.
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.testimonialsScrollView}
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

const CropCard = ({ title, icon, description, onPress }) => (
  <TouchableOpacity onPress={onPress} style={styles.cropCard}>
    <View style={styles.cropCardIconContainer}>
      <MaterialCommunityIcons name={icon} size={30} color="white" />
    </View>
    <View style={styles.cropCardTextContainer}>
      <Text style={styles.cropCardTitle}>{title}</Text>
      <Text style={styles.cropCardDescription}>{description}</Text>
    </View>
    <MaterialCommunityIcons name="chevron-right" size={24} color="white" />
  </TouchableOpacity>
);

const StatItem = ({ value, label }) => (
  <View style={styles.statItem}>
    <Text style={styles.statItemValue}>{value}</Text>
    <Text style={styles.statItemLabel}>{label}</Text>
  </View>
);

const TestimonialCard = ({ quote, userName, imageUri }) => (
  <View style={styles.testimonialCard}>
    <Text style={styles.testimonialQuote}>"{quote}"</Text>
    <View style={styles.testimonialAuthorContainer}>
      <Image source={{ uri: imageUri }} style={styles.testimonialImage} />
      <Text style={styles.testimonialAuthorName}>{userName}</Text>
    </View>
  </View>
);

// --- StyleSheet ---

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ecfdf5", // emerald-50
  },
  // Header Image
  headerImageContainer: {
    position: "relative",
    width: "100%",
    height: 192,
    marginBottom: 24,
  },
  headerImage: {
    width: "100%",
    height: "100%",
  },
  headerImageOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  headerImageText: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
  },
  // Content & Typography
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 0,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#065f46", // green-800
  },
  subtitle: {
    fontSize: 16,
    color: "#475569", // slate-600
    marginTop: 4,
    marginBottom: 24,
  },
  subtitleNoMargin: {
    fontSize: 16,
    color: "#475569", // slate-600
    marginTop: 4,
  },
  // Crop Cards
  cropCardsContainer: {
    // Simulates space-y-4
  },
  cropCard: {
    backgroundColor: "#065f46", // emerald-800
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16, // for space-y-4
    // Shadow for Android
    elevation: 5,
    // Shadow for iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  cropCardIconContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    padding: 12,
    borderRadius: 999,
    marginRight: 16,
  },
  cropCardTextContainer: {
    flex: 1,
  },
  cropCardTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  cropCardDescription: {
    color: "rgba(255, 255, 255, 0.8)",
    fontSize: 14,
    marginTop: 4,
  },
  // Stats Section
  statsContainer: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 24,
    marginHorizontal: 20,
    marginVertical: 32,
    borderWidth: 1,
    borderColor: "#e2e8f0", // slate-200
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
    width: "50%",
  },
  statItemValue: {
    color: "#047857", // green-700
    fontSize: 36,
    fontWeight: "bold",
  },
  statItemLabel: {
    color: "#64748b", // slate-500
    fontSize: 14,
    marginTop: 4,
  },
  // Success Stories
  successStoriesContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  testimonialsScrollView: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  testimonialCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    marginRight: 16,
    width: 288,
    borderWidth: 1,
    borderColor: "#e2e8f0", // slate-200
  },
  testimonialQuote: {
    color: "#475569", // slate-600
    fontStyle: "italic",
    marginBottom: 16,
  },
  testimonialAuthorContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: "auto",
  },
  testimonialImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  testimonialAuthorName: {
    color: "#1e293b", // slate-800
    fontWeight: "bold",
  },
});
