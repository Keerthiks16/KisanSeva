import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width, height } = Dimensions.get("window");

const AnalyticsScreen = () => {
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const plantGrowthAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const waterProgressAnim = useRef(new Animated.Value(0)).current;
  const sunlightProgressAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const floatingParticles = useRef(
    [...Array(20)].map(() => new Animated.Value(0))
  ).current;

  useEffect(() => {
    // Initial fade in animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();

    // Plant growth animation
    Animated.timing(plantGrowthAnim, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: false,
    }).start();

    // Progress bar animations with delays
    setTimeout(() => {
      Animated.timing(progressAnim, {
        toValue: 0.87,
        duration: 2000,
        useNativeDriver: false,
      }).start();
    }, 1000);

    setTimeout(() => {
      Animated.timing(waterProgressAnim, {
        toValue: 0.92,
        duration: 2000,
        useNativeDriver: false,
      }).start();
    }, 1500);

    setTimeout(() => {
      Animated.timing(sunlightProgressAnim, {
        toValue: 0.95,
        duration: 2000,
        useNativeDriver: false,
      }).start();
    }, 2000);

    // Pulse animation for various elements
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Floating particles animation
    floatingParticles.forEach((particle, index) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(particle, {
            toValue: 1,
            duration: 3000 + Math.random() * 2000,
            useNativeDriver: true,
          }),
          Animated.timing(particle, {
            toValue: 0,
            duration: 100,
            useNativeDriver: true,
          }),
        ])
      ).start();
    });
  }, []);

  const AnimatedProgressBar = ({ progress, color, label, percentage }) => (
    <View style={styles.progressContainer}>
      <View style={styles.progressHeader}>
        <Text style={[styles.progressLabel, { color }]}>{label}</Text>
        <Animated.Text
          style={[
            styles.progressPercentage,
            { color, transform: [{ scale: pulseAnim }] },
          ]}
        >
          {percentage}%
        </Animated.Text>
      </View>
      <View style={styles.progressBarBackground}>
        <Animated.View
          style={[
            styles.progressBarFill,
            {
              backgroundColor: color,
              width: progress.interpolate({
                inputRange: [0, 1],
                outputRange: ["0%", "100%"],
              }),
            },
          ]}
        />
      </View>
    </View>
  );

  const FloatingParticle = ({ animValue, delay = 0 }) => (
    <Animated.View
      style={[
        styles.particle,
        {
          transform: [
            {
              translateY: animValue.interpolate({
                inputRange: [0, 1],
                outputRange: [0, -50],
              }),
            },
            {
              scale: animValue.interpolate({
                inputRange: [0, 0.5, 1],
                outputRange: [0, 1, 0],
              }),
            },
          ],
          opacity: animValue.interpolate({
            inputRange: [0, 0.5, 1],
            outputRange: [0, 1, 0],
          }),
        },
      ]}
    />
  );

  const PlantVisualization = () => (
    <View style={styles.plantContainer}>
      <LinearGradient
        colors={["#1e3a8a", "#0369a1", "#059669"]}
        style={styles.skyGradient}
      />

      {/* Sun */}
      <Animated.View
        style={[
          styles.sun,
          {
            transform: [{ scale: pulseAnim }],
          },
        ]}
      >
        <LinearGradient
          colors={["#fbbf24", "#f97316"]}
          style={styles.sunGradient}
        />
        {[...Array(8)].map((_, i) => (
          <View
            key={i}
            style={[
              styles.sunRay,
              {
                transform: [{ rotate: `${i * 45}deg` }],
              },
            ]}
          />
        ))}
      </Animated.View>

      {/* Clouds */}
      <Animated.View
        style={[styles.cloud1, { transform: [{ translateX: pulseAnim }] }]}
      />
      <Animated.View
        style={[styles.cloud2, { transform: [{ translateX: pulseAnim }] }]}
      />

      {/* Ground */}
      <LinearGradient
        colors={["#92400e", "#a16207", "#059669"]}
        style={styles.ground}
      />

      {/* Plant Stem */}
      <Animated.View
        style={[
          styles.plantStem,
          {
            height: plantGrowthAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 120],
            }),
          },
        ]}
      >
        <LinearGradient
          colors={["#166534", "#16a34a"]}
          style={styles.stemGradient}
        />

        {/* Leaves */}
        {[...Array(6)].map((_, i) => (
          <Animated.View
            key={i}
            style={[
              styles.leaf,
              {
                top: 20 + i * 15,
                left: i % 2 === 0 ? -16 : 12,
                transform: [
                  { rotate: i % 2 === 0 ? "-25deg" : "25deg" },
                  {
                    scale: plantGrowthAnim.interpolate({
                      inputRange: [0, 0.5, 1],
                      outputRange: [0, 0, 1],
                    }),
                  },
                ],
                opacity: plantGrowthAnim.interpolate({
                  inputRange: [0, 0.6, 1],
                  outputRange: [0, 0, 1],
                }),
              },
            ]}
          >
            <LinearGradient
              colors={["#16a34a", "#15803d"]}
              style={styles.leafGradient}
            />
          </Animated.View>
        ))}

        {/* Flowers */}
        {[...Array(3)].map((_, i) => (
          <Animated.View
            key={i}
            style={[
              styles.flower,
              {
                top: 30 + i * 25,
                left: i % 2 === 0 ? -8 : 8,
                transform: [
                  {
                    scale: plantGrowthAnim.interpolate({
                      inputRange: [0, 0.7, 1],
                      outputRange: [0, 0, 1],
                    }),
                  },
                ],
                opacity: plantGrowthAnim.interpolate({
                  inputRange: [0, 0.8, 1],
                  outputRange: [0, 0, 1],
                }),
              },
            ]}
          >
            <LinearGradient
              colors={["#ec4899", "#dc2626"]}
              style={styles.flowerGradient}
            />
            <View style={styles.flowerCenter} />
          </Animated.View>
        ))}
      </Animated.View>

      {/* Root System */}
      <View style={styles.rootSystem}>
        {[...Array(5)].map((_, i) => (
          <Animated.View
            key={i}
            style={[
              styles.root,
              {
                left: (i - 2) * 8,
                height: 15 + i * 3,
                transform: [
                  {
                    scaleY: plantGrowthAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.3, 1],
                    }),
                  },
                ],
              },
            ]}
          />
        ))}
      </View>

      {/* Floating Particles */}
      {floatingParticles.slice(0, 10).map((particle, i) => (
        <View
          key={i}
          style={[
            styles.particleContainer,
            {
              left: "45%",
              bottom: 50 + i * 15,
            },
          ]}
        >
          <FloatingParticle animValue={particle} delay={i * 200} />
        </View>
      ))}

      {/* Rain Effect */}
      {[...Array(10)].map((_, i) => (
        <Animated.View
          key={i}
          style={[
            styles.rainDrop,
            {
              left: `${Math.random() * 100}%`,
              transform: [
                {
                  translateY: pulseAnim.interpolate({
                    inputRange: [1, 1.1],
                    outputRange: [0, 300],
                  }),
                },
              ],
            },
          ]}
        />
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#111827" />

      {/* Animated Background Grid */}
      <View style={styles.backgroundGrid}>
        <LinearGradient
          colors={["#111827", "#166534", "#000000"]}
          style={StyleSheet.absoluteFillObject}
        />

        {/* Grid Lines */}
        {[...Array(10)].map((_, i) => (
          <Animated.View
            key={`v-${i}`}
            style={[
              styles.gridLineVertical,
              {
                left: `${i * 10}%`,
                transform: [
                  {
                    translateY: pulseAnim.interpolate({
                      inputRange: [1, 1.1],
                      outputRange: [0, 10],
                    }),
                  },
                ],
              },
            ]}
          />
        ))}

        {[...Array(8)].map((_, i) => (
          <Animated.View
            key={`h-${i}`}
            style={[
              styles.gridLineHorizontal,
              {
                top: `${i * 12.5}%`,
                transform: [
                  {
                    translateX: pulseAnim.interpolate({
                      inputRange: [1, 1.1],
                      outputRange: [0, 10],
                    }),
                  },
                ],
              },
            ]}
          />
        ))}

        {/* Background Particles */}
        {floatingParticles.slice(10).map((particle, i) => (
          <Animated.View
            key={i}
            style={[
              styles.backgroundParticle,
              {
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                transform: [
                  {
                    translateY: particle.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, -20],
                    }),
                  },
                  { rotate: "45deg" },
                ],
                opacity: particle.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [0.3, 0.8, 0.3],
                }),
              },
            ]}
          />
        ))}
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          {/* Header */}
          <View style={styles.header}>
            <Animated.Text
              style={[
                styles.title,
                {
                  transform: [{ scale: pulseAnim }],
                },
              ]}
            >
              Living <Text style={styles.titleAccent}>Ecosystem</Text>
            </Animated.Text>
            <Text style={styles.subtitle}>
              Experience the future of agriculture with our AI-powered growth
              simulation
            </Text>
          </View>

          {/* Main Container */}
          <View style={styles.mainContainer}>
            <LinearGradient
              colors={["rgba(0,0,0,0.8)", "rgba(21,128,61,0.8)"]}
              style={styles.containerGradient}
            >
              <View style={styles.contentGrid}>
                {/* Plant Visualization */}
                <View style={styles.leftColumn}>
                  <PlantVisualization />
                </View>

                {/* Analytics Dashboard */}
                <View style={styles.rightColumn}>
                  <Animated.Text
                    style={[
                      styles.dashboardTitle,
                      {
                        transform: [{ scale: pulseAnim }],
                      },
                    ]}
                  >
                    Get Growth Data
                  </Animated.Text>

                  <View style={styles.analyticsContainer}>
                    <AnimatedProgressBar
                      progress={progressAnim}
                      color="#10b981"
                      label="Growth Progress"
                      percentage="87"
                    />

                    <AnimatedProgressBar
                      progress={waterProgressAnim}
                      color="#3b82f6"
                      label="Water Level"
                      percentage="92"
                    />

                    <AnimatedProgressBar
                      progress={sunlightProgressAnim}
                      color="#f59e0b"
                      label="Sunlight"
                      percentage="95"
                    />
                  </View>

                  {/* CTA Button */}
                  <TouchableOpacity
                    style={styles.ctaButton}
                    activeOpacity={0.8}
                  >
                    <LinearGradient
                      colors={["#10b981", "#059669"]}
                      style={styles.ctaGradient}
                    >
                      <Animated.Text
                        style={[
                          styles.ctaText,
                          {
                            transform: [{ scale: pulseAnim }],
                          },
                        ]}
                      >
                        Launch Growth Simulation
                      </Animated.Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </View>
            </LinearGradient>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827",
  },
  backgroundGrid: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  gridLineVertical: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: "rgba(34, 197, 94, 0.2)",
  },
  gridLineHorizontal: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: "rgba(34, 197, 94, 0.2)",
  },
  backgroundParticle: {
    position: "absolute",
    width: 4,
    height: 4,
    backgroundColor: "#10b981",
    borderRadius: 2,
  },
  scrollView: {
    flex: 1,
    zIndex: 10,
  },
  content: {
    paddingTop: 80,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#ffffff",
    textAlign: "center",
    marginBottom: 16,
  },
  titleAccent: {
    color: "#10b981",
  },
  subtitle: {
    fontSize: 18,
    color: "#bbf7d0",
    textAlign: "center",
    paddingHorizontal: 20,
    lineHeight: 24,
  },
  mainContainer: {
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#10b981",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 25,
    elevation: 10,
  },
  containerGradient: {
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(34, 197, 94, 0.3)",
  },
  contentGrid: {
    flexDirection: "column",
    gap: 32,
  },
  leftColumn: {
    flex: 1,
  },
  rightColumn: {
    flex: 1,
  },

  // Plant Visualization Styles
  plantContainer: {
    height: 300,
    borderRadius: 16,
    overflow: "hidden",
    position: "relative",
  },
  skyGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  sun: {
    position: "absolute",
    top: 24,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    overflow: "hidden",
  },
  sunGradient: {
    flex: 1,
    borderRadius: 32,
  },
  sunRay: {
    position: "absolute",
    width: 2,
    height: 24,
    backgroundColor: "#fbbf24",
    borderRadius: 1,
    top: -12,
    left: "50%",
    marginLeft: -1,
    transformOrigin: "50% 44px",
  },
  cloud1: {
    position: "absolute",
    top: 16,
    left: 16,
    width: 64,
    height: 32,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 16,
  },
  cloud2: {
    position: "absolute",
    top: 32,
    right: 32,
    width: 48,
    height: 24,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    borderRadius: 12,
  },
  ground: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
  },
  plantStem: {
    position: "absolute",
    bottom: 80,
    left: "50%",
    marginLeft: -12,
    width: 24,
    borderRadius: 12,
    overflow: "hidden",
  },
  stemGradient: {
    flex: 1,
    borderRadius: 12,
  },
  leaf: {
    position: "absolute",
    width: 32,
    height: 16,
    borderRadius: 8,
    overflow: "hidden",
  },
  leafGradient: {
    flex: 1,
    borderRadius: 8,
  },
  flower: {
    position: "absolute",
    width: 12,
    height: 12,
    borderRadius: 6,
    overflow: "hidden",
  },
  flowerGradient: {
    flex: 1,
    borderRadius: 6,
  },
  flowerCenter: {
    position: "absolute",
    top: 2,
    left: 2,
    right: 2,
    bottom: 2,
    backgroundColor: "#fbbf24",
    borderRadius: 4,
  },
  rootSystem: {
    position: "absolute",
    bottom: 60,
    left: "50%",
    marginLeft: -20,
    width: 40,
  },
  root: {
    position: "absolute",
    bottom: 0,
    width: 2,
    backgroundColor: "#a16207",
    borderRadius: 1,
  },
  particleContainer: {
    position: "absolute",
  },
  particle: {
    width: 8,
    height: 8,
    backgroundColor: "#10b981",
    borderRadius: 4,
  },
  rainDrop: {
    position: "absolute",
    width: 2,
    height: 16,
    backgroundColor: "rgba(147, 197, 253, 0.6)",
    borderRadius: 1,
    top: -16,
  },

  // Analytics Dashboard Styles
  dashboardTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#10b981",
    marginBottom: 32,
    textAlign: "center",
  },
  analyticsContainer: {
    gap: 24,
    marginBottom: 32,
  },
  progressContainer: {
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(34, 197, 94, 0.3)",
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  progressLabel: {
    fontSize: 16,
    fontWeight: "500",
  },
  progressPercentage: {
    fontSize: 20,
    fontWeight: "bold",
  },
  progressBarBackground: {
    height: 12,
    backgroundColor: "#374151",
    borderRadius: 6,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 6,
    shadowColor: "#10b981",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 5,
    elevation: 5,
  },
  ctaButton: {
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#10b981",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 8,
  },
  ctaGradient: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    alignItems: "center",
  },
  ctaText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default AnalyticsScreen;
