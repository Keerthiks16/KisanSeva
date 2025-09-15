import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  Image,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const { width, height } = Dimensions.get("window");

const WeatherComponent = ({ location, onWeatherData }) => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeatherData = async () => {
    if (!location.trim()) {
      setError("Please enter a location");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const API_KEY = "3f4d4fb5687d8952e20514b35bd51c49";

      const currentResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(location)}&appid=${API_KEY}&units=metric`
      );

      if (!currentResponse.ok) {
        throw new Error("Location not found or API error");
      }

      const currentData = await currentResponse.json();
      const { lat, lon } = currentData.coord;

      const forecastResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&cnt=40`
      );

      if (!forecastResponse.ok) {
        throw new Error("Forecast data unavailable");
      }

      const forecastData = await forecastResponse.json();
      const processedData = processWeatherData(currentData, forecastData);

      setWeatherData(processedData);
      onWeatherData(processedData);
    } catch (err) {
      setError(`Weather API Error: ${err.message}`);
      console.error("Weather fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const processWeatherData = (current, forecast) => {
    const temps = forecast.list.map((item) => item.main.temp);
    const rainfall = forecast.list.map((item) =>
      item.rain ? item.rain["3h"] || 0 : 0
    );
    const humidity = forecast.list.map((item) => item.main.humidity);

    const avgTemp = temps.reduce((a, b) => a + b, 0) / temps.length;
    const totalRainfall = rainfall.reduce((a, b) => a + b, 0);
    const avgHumidity = humidity.reduce((a, b) => a + b, 0) / humidity.length;
    const hotDays = temps.filter((t) => t > 35).length;
    const dryDays = rainfall.filter((r) => r < 0.1).length;

    const droughtRisk =
      (dryDays >= 30 && totalRainfall < 5) || (hotDays >= 10 && avgTemp > 32);
    const heatStress = hotDays >= 8 && avgTemp > 30;
    const waterloggingRisk = totalRainfall > 50 || rainfall.some((r) => r > 15);

    let stressLevel = 0;
    if (droughtRisk) stressLevel += 0.4;
    if (heatStress) stressLevel += 0.3;
    if (waterloggingRisk) stressLevel += 0.3;

    return {
      location: current.name,
      country: current.sys.country,
      current: {
        temp: current.main.temp,
        humidity: current.main.humidity,
        precipitation: current.rain ? current.rain["1h"] || 0 : 0,
        description: current.weather[0].description,
      },
      historical: {
        avgTemp,
        maxTemp: Math.max(...temps),
        minTemp: Math.min(...temps),
        totalRainfall,
        hotDays,
        dryDays: Math.floor(dryDays / 8),
        avgHumidity,
      },
      stressIndicators: {
        droughtRisk,
        heatStress,
        waterloggingRisk,
        overallStressLevel: Math.min(stressLevel, 1.0),
      },
    };
  };

  return (
    <View style={styles.weatherContainer}>
      <View style={styles.weatherHeader}>
        <Ionicons name="location" size={20} color="#10b981" />
        <Text style={styles.weatherTitle}>Weather Analysis</Text>
      </View>

      <TouchableOpacity
        onPress={fetchWeatherData}
        disabled={loading || !location.trim()}
        style={[
          styles.weatherButton,
          (loading || !location.trim()) && styles.weatherButtonDisabled,
        ]}
      >
        {loading ? (
          <ActivityIndicator size="small" color="#ffffff" />
        ) : (
          <Ionicons name="cloud-outline" size={16} color="#ffffff" />
        )}
        <Text style={styles.weatherButtonText}>
          {loading ? "Analyzing Weather..." : "Analyze Weather Conditions"}
        </Text>
      </TouchableOpacity>

      {error && (
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={16} color="#ef4444" />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {weatherData && (
        <View style={styles.weatherDataContainer}>
          <View style={styles.weatherGrid}>
            <View style={styles.weatherCard}>
              <View style={styles.weatherCardHeader}>
                <Ionicons
                  name="thermometer-outline"
                  size={16}
                  color="#ef4444"
                />
                <Text style={styles.weatherCardLabel}>Temperature</Text>
              </View>
              <Text style={styles.weatherCardValue}>
                {weatherData.current.temp}°C
              </Text>
              <Text style={styles.weatherCardSubtext}>
                Avg: {weatherData.historical.avgTemp.toFixed(1)}°C
              </Text>
            </View>

            <View style={styles.weatherCard}>
              <View style={styles.weatherCardHeader}>
                <Ionicons name="water-outline" size={16} color="#3b82f6" />
                <Text style={styles.weatherCardLabel}>Rainfall (5d)</Text>
              </View>
              <Text style={styles.weatherCardValue}>
                {weatherData.historical.totalRainfall.toFixed(1)}mm
              </Text>
              <Text style={styles.weatherCardSubtext}>
                Dry periods: {weatherData.historical.dryDays}
              </Text>
            </View>
          </View>

          <View style={styles.stressIndicatorsContainer}>
            <Text style={styles.stressTitle}>Stress Indicators</Text>

            {weatherData.stressIndicators.droughtRisk && (
              <View style={[styles.stressAlert, styles.droughtAlert]}>
                <Ionicons name="sunny-outline" size={14} color="#ef4444" />
                <Text style={styles.stressAlertText}>
                  High drought risk detected
                </Text>
              </View>
            )}

            {weatherData.stressIndicators.heatStress && (
              <View style={[styles.stressAlert, styles.heatAlert]}>
                <Ionicons
                  name="thermometer-outline"
                  size={14}
                  color="#f97316"
                />
                <Text style={styles.stressAlertText}>
                  Heat stress conditions present
                </Text>
              </View>
            )}

            {weatherData.stressIndicators.waterloggingRisk && (
              <View style={[styles.stressAlert, styles.waterAlert]}>
                <Ionicons name="rainy-outline" size={14} color="#3b82f6" />
                <Text style={styles.stressAlertText}>
                  Waterlogging risk detected
                </Text>
              </View>
            )}

            <View style={styles.overallStressContainer}>
              <View style={styles.overallStressHeader}>
                <Text style={styles.overallStressLabel}>
                  Overall Stress Level
                </Text>
                <Text style={styles.overallStressValue}>
                  {Math.round(
                    weatherData.stressIndicators.overallStressLevel * 100
                  )}
                  %
                </Text>
              </View>
              <View style={styles.progressBarContainer}>
                <View
                  style={[
                    styles.progressBarFill,
                    {
                      width: `${weatherData.stressIndicators.overallStressLevel * 100}%`,
                    },
                  ]}
                />
              </View>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

const CropStressMapperScreen = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [processedImage, setProcessedImage] = useState(null);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [location, setLocation] = useState("Pune, Maharashtra");
  const [weatherData, setWeatherData] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    requestPermission();
  }, []);

  const requestPermission = async () => {
    if (Platform.OS !== "web") {
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission needed",
          "Sorry, we need camera roll permissions to make this work!"
        );
      }
    }
  };

  const handleImageUpload = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled) {
        setSelectedImage(result.assets[0].uri);
        setError(null);
        setProcessedImage(null);
        setAnalysisResults(null);
      }
    } catch (error) {
      setError("Failed to pick image");
      console.error("Image picker error:", error);
    }
  };

  const handleWeatherData = (data) => {
    setWeatherData(data);
  };

  const processImage = async () => {
    if (!selectedImage) {
      setError("Please select an image first");
      return;
    }

    if (!weatherData) {
      setError("Please analyze weather conditions first");
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      // Simulate image analysis with mock results
      await new Promise((resolve) => setTimeout(resolve, 3000));

      const mockResults = [
        {
          type: "drought",
          severity: 0.75,
          confidence: 0.88,
          weatherInfluence:
            "Confirmed by weather analysis: drought conditions detected",
        },
        {
          type: "waterlogging",
          severity: 0.45,
          confidence: 0.72,
          weatherInfluence: "Minimal weather impact on waterlogging risk",
        },
        {
          type: "drought",
          severity: 0.62,
          confidence: 0.85,
          weatherInfluence: "Heat stress contributing to drought conditions",
        },
      ];

      setProcessedImage(selectedImage); // In real app, this would be the processed image
      setAnalysisResults(mockResults);
    } catch (err) {
      setError("Failed to process image: " + err.message);
      console.error("Image processing error:", err);
    } finally {
      setIsProcessing(false);
    }
  };

  const getStressColor = (type, severity) => {
    const colors = {
      drought: severity > 0.6 ? "#dc2626" : "#f59e0b",
      waterlogging: severity > 0.6 ? "#1e40af" : "#3b82f6",
    };
    return colors[type] || "#6b7280";
  };

  const getStressIcon = (type) => {
    const icons = {
      drought: "sunny-outline",
      waterlogging: "rainy-outline",
    };
    return icons[type] || "alert-circle-outline";
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />

      <LinearGradient
        colors={["#f8fafc", "#e2e8f0", "#cbd5e1"]}
        style={styles.backgroundGradient}
      />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>AI Crop Stress Mapper</Text>
            <Text style={styles.subtitle}>
              Real-time crop stress detection using weather API integration and
              ML analysis
            </Text>
          </View>

          {/* Location Input */}
          <View style={styles.locationContainer}>
            <Text style={styles.locationLabel}>Location</Text>
            <TextInput
              style={styles.locationInput}
              placeholder="Enter location (e.g., Pune, Maharashtra)"
              value={location}
              onChangeText={setLocation}
              placeholderTextColor="#64748b"
            />
          </View>

          {/* Main Content Grid */}
          <View style={styles.mainGrid}>
            {/* Weather Analysis */}
            <WeatherComponent
              location={location}
              onWeatherData={handleWeatherData}
            />

            {/* Image Upload */}
            <View style={styles.uploadContainer}>
              <View style={styles.uploadHeader}>
                <Ionicons name="camera" size={20} color="#10b981" />
                <Text style={styles.uploadTitle}>Upload Crop Image</Text>
              </View>

              <TouchableOpacity
                onPress={handleImageUpload}
                style={styles.uploadArea}
              >
                <Ionicons name="camera" size={48} color="#64748b" />
                <Text style={styles.uploadText}>
                  Click to upload or drag & drop
                </Text>
                <Text style={styles.uploadSubtext}>
                  PNG, JPG, JPEG up to 10MB
                </Text>
              </TouchableOpacity>

              {selectedImage && (
                <View style={styles.imagePreviewContainer}>
                  <Image
                    source={{ uri: selectedImage }}
                    style={styles.imagePreview}
                  />
                  <TouchableOpacity
                    onPress={processImage}
                    disabled={isProcessing || !weatherData}
                    style={[
                      styles.analyzeButton,
                      (isProcessing || !weatherData) &&
                        styles.analyzeButtonDisabled,
                    ]}
                  >
                    {isProcessing ? (
                      <ActivityIndicator size="small" color="#ffffff" />
                    ) : (
                      <Ionicons
                        name="checkmark-circle"
                        size={20}
                        color="#ffffff"
                      />
                    )}
                    <Text style={styles.analyzeButtonText}>
                      {isProcessing ? "Analyzing..." : "Analyze Crop Stress"}
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>

            {/* Analysis Results */}
            <View style={styles.resultsContainer}>
              <Text style={styles.resultsTitle}>Analysis Results</Text>

              {error && (
                <View style={styles.errorContainer}>
                  <Ionicons name="alert-circle" size={16} color="#ef4444" />
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              )}

              {processedImage && (
                <View style={styles.processedImageContainer}>
                  <View style={styles.imageContainer}>
                    <Image
                      source={{ uri: processedImage }}
                      style={styles.processedImage}
                    />
                    <TouchableOpacity style={styles.downloadButton}>
                      <Ionicons name="download" size={16} color="#10b981" />
                    </TouchableOpacity>
                  </View>

                  {analysisResults && analysisResults.length > 0 && (
                    <View style={styles.stressResultsContainer}>
                      <Text style={styles.stressResultsTitle}>
                        Detected Stress Areas ({analysisResults.length})
                      </Text>
                      {analysisResults.slice(0, 5).map((result, index) => (
                        <View
                          key={index}
                          style={[
                            styles.stressResultCard,
                            {
                              borderLeftColor: getStressColor(
                                result.type,
                                result.severity
                              ),
                            },
                          ]}
                        >
                          <View style={styles.stressResultHeader}>
                            <View style={styles.stressResultInfo}>
                              <Ionicons
                                name={getStressIcon(result.type)}
                                size={16}
                                color={getStressColor(
                                  result.type,
                                  result.severity
                                )}
                              />
                              <Text style={styles.stressResultType}>
                                {result.type.charAt(0).toUpperCase() +
                                  result.type.slice(1).replace("_", " ")}
                              </Text>
                            </View>
                            <View style={styles.stressResultStats}>
                              <View
                                style={[
                                  styles.severityBadge,
                                  {
                                    backgroundColor: getStressColor(
                                      result.type,
                                      result.severity
                                    ),
                                  },
                                ]}
                              >
                                <Text style={styles.severityText}>
                                  {Math.round(result.severity * 100)}%
                                </Text>
                              </View>
                              <Text style={styles.confidenceText}>
                                {Math.round(result.confidence * 100)}% conf
                              </Text>
                            </View>
                          </View>
                          <Text style={styles.weatherInfluenceText}>
                            {result.weatherInfluence}
                          </Text>
                        </View>
                      ))}
                      {analysisResults.length > 5 && (
                        <Text style={styles.moreResultsText}>
                          +{analysisResults.length - 5} more areas detected
                        </Text>
                      )}
                    </View>
                  )}

                  {(!analysisResults || analysisResults.length === 0) && (
                    <View style={styles.healthyContainer}>
                      <Ionicons
                        name="checkmark-circle"
                        size={32}
                        color="#10b981"
                      />
                      <Text style={styles.healthyTitle}>
                        No significant crop stress detected
                      </Text>
                      <Text style={styles.healthySubtext}>
                        The crop appears to be healthy!
                      </Text>
                    </View>
                  )}
                </View>
              )}

              {!processedImage && !error && (
                <View style={styles.placeholderContainer}>
                  <Text style={styles.placeholderText}>
                    Upload an image and analyze weather conditions to begin
                  </Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  backgroundGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  scrollView: {
    flex: 1,
    zIndex: 10,
  },
  content: {
    paddingTop: 60,
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1f2937",
    textAlign: "center",
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
    paddingHorizontal: 20,
    lineHeight: 24,
  },
  locationContainer: {
    marginBottom: 24,
  },
  locationLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
    marginBottom: 8,
  },
  locationInput: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#10b981",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: "#1f2937",
  },
  mainGrid: {
    gap: 24,
  },

  // Weather Component Styles
  weatherContainer: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#10b981",
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  weatherHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 16,
  },
  weatherTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1f2937",
  },
  weatherButton: {
    backgroundColor: "#10b981",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  weatherButtonDisabled: {
    opacity: 0.5,
  },
  weatherButtonText: {
    color: "#ffffff",
    fontWeight: "600",
  },
  errorContainer: {
    marginTop: 16,
    padding: 12,
    backgroundColor: "#fef2f2",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#fecaca",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  errorText: {
    color: "#ef4444",
    fontSize: 14,
    flex: 1,
  },
  weatherDataContainer: {
    marginTop: 16,
  },
  weatherGrid: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 16,
  },
  weatherCard: {
    flex: 1,
    backgroundColor: "#f9fafb",
    borderWidth: 1,
    borderColor: "#10b981",
    borderRadius: 12,
    padding: 12,
  },
  weatherCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  weatherCardLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
  },
  weatherCardValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 4,
  },
  weatherCardSubtext: {
    fontSize: 12,
    color: "#6b7280",
  },
  stressIndicatorsContainer: {
    gap: 8,
  },
  stressTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#374151",
    marginBottom: 8,
  },
  stressAlert: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
  },
  droughtAlert: {
    backgroundColor: "#fef2f2",
    borderColor: "#fecaca",
  },
  heatAlert: {
    backgroundColor: "#fff7ed",
    borderColor: "#fed7aa",
  },
  waterAlert: {
    backgroundColor: "#eff6ff",
    borderColor: "#bfdbfe",
  },
  stressAlertText: {
    fontSize: 14,
    color: "#374151",
  },
  overallStressContainer: {
    marginTop: 12,
    padding: 12,
    backgroundColor: "#f9fafb",
    borderWidth: 1,
    borderColor: "#10b981",
    borderRadius: 12,
  },
  overallStressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  overallStressLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
  },
  overallStressValue: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#10b981",
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: "#e5e7eb",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#10b981",
    borderRadius: 4,
  },

  // Upload Container Styles
  uploadContainer: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#10b981",
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  uploadHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 16,
  },
  uploadTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1f2937",
  },
  uploadArea: {
    borderWidth: 2,
    borderColor: "#d1d5db",
    borderStyle: "dashed",
    borderRadius: 12,
    paddingVertical: 48,
    paddingHorizontal: 24,
    alignItems: "center",
    backgroundColor: "#f9fafb",
  },
  uploadText: {
    color: "#6b7280",
    fontSize: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  uploadSubtext: {
    color: "#9ca3af",
    fontSize: 14,
  },
  imagePreviewContainer: {
    marginTop: 16,
  },
  imagePreview: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    marginBottom: 16,
  },
  analyzeButton: {
    backgroundColor: "#10b981",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  analyzeButtonDisabled: {
    opacity: 0.5,
  },
  analyzeButtonText: {
    color: "#ffffff",
    fontWeight: "600",
  },

  // Results Container Styles
  resultsContainer: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#10b981",
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: 16,
  },
  processedImageContainer: {
    gap: 16,
  },
  imageContainer: {
    position: "relative",
  },
  processedImage: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#10b981",
  },
  downloadButton: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#10b981",
  },
  stressResultsContainer: {
    gap: 12,
  },
  stressResultsTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#374151",
  },
  stressResultCard: {
    padding: 12,
    backgroundColor: "#f9fafb",
    borderRadius: 8,
    borderLeftWidth: 4,
  },
  stressResultHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  stressResultInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stressResultType: {
    fontSize: 16,
    fontWeight: "500",
    color: "#374151",
  },
  stressResultStats: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  severityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  severityText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "bold",
  },
  confidenceText: {
    fontSize: 12,
    color: "#6b7280",
  },
  weatherInfluenceText: {
    fontSize: 12,
    color: "#6b7280",
    fontStyle: "italic",
  },
  moreResultsText: {
    fontSize: 14,
    color: "#6b7280",
    textAlign: "center",
  },
  healthyContainer: {
    alignItems: "center",
    paddingVertical: 32,
  },
  healthyTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1f2937",
    marginTop: 8,
    marginBottom: 4,
  },
  healthySubtext: {
    fontSize: 14,
    color: "#6b7280",
    textAlign: "center",
  },
  placeholderContainer: {
    alignItems: "center",
    paddingVertical: 32,
  },
  placeholderText: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
  },
});

export default CropStressMapperScreen;
