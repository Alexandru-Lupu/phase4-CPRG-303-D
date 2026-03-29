import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
} from "react-native";

type ScreenKey = "calculator" | "converter" | "graphs";

const screens: ScreenKey[] = ["calculator", "converter", "graphs"];

export default function Index() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goNext = () => {
    setCurrentIndex((prev) => (prev === screens.length - 1 ? 0 : prev + 1));
  };

  const goPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? screens.length - 1 : prev - 1));
  };

  const currentScreen = screens[currentIndex];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.page}>
        <View style={styles.phone}>
          <View style={styles.topBar}>
            <Text style={styles.timeText}>9:41</Text>
            <Text style={styles.topBarTitle}>Add It Up</Text>
            <Text style={styles.timeText}>100%</Text>
          </View>

          <View style={styles.header}>
            <Text style={styles.appTitle}>Add It Up</Text>
            <Text style={styles.screenTitle}>
              {currentScreen === "calculator" && "Calculator"}
              {currentScreen === "converter" && "Converter"}
              {currentScreen === "graphs" && "Graphs"}
            </Text>
          </View>

          <View style={styles.content}>
            {currentScreen === "calculator" && <CalculatorScreen />}
            {currentScreen === "converter" && <ConverterScreen />}
            {currentScreen === "graphs" && <GraphsScreen />}
          </View>

          <View style={styles.navButtons}>
            <Pressable style={styles.secondaryButton} onPress={goPrevious}>
              <Text style={styles.secondaryButtonText}>Previous</Text>
            </Pressable>

            <Text style={styles.counterText}>
              {currentIndex + 1} / {screens.length}
            </Text>

            <Pressable style={styles.primaryButton} onPress={goNext}>
              <Text style={styles.primaryButtonText}>Next</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

function CalculatorScreen() {
  const rows = [
    ["C", "+/-", "%", "÷"],
    ["7", "8", "9", "×"],
    ["4", "5", "6", "−"],
    ["1", "2", "3", "+"],
    ["0", ".", "⌫", "="],
  ];

  return (
    <View style={styles.screenWrapper}>
      <View style={styles.displayCard}>
        <Text style={styles.expressionText}>124 + 89</Text>
        <Text style={styles.resultText}>213</Text>
      </View>

      <View style={styles.keypad}>
        {rows.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.keypadRow}>
            {row.map((item) => {
              const isOperator = ["÷", "×", "−", "+", "="].includes(item);
              const isUtility = ["C", "+/-", "%", "⌫"].includes(item);

              return (
                <View
                  key={item}
                  style={[
                    styles.keyButton,
                    isOperator && styles.operatorButton,
                    isUtility && styles.utilityButton,
                  ]}
                >
                  <Text
                    style={[
                      styles.keyButtonText,
                      isOperator && styles.operatorButtonText,
                    ]}
                  >
                    {item}
                  </Text>
                </View>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}

function ConverterScreen() {
  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.card}>
        <Text style={styles.label}>Category</Text>
        <View style={styles.inputBox}>
          <Text style={styles.inputText}>Length</Text>
        </View>

        <View style={styles.twoColumnRow}>
          <View style={styles.column}>
            <Text style={styles.label}>From</Text>
            <View style={styles.inputBox}>
              <Text style={styles.inputText}>Centimeters</Text>
            </View>
          </View>

          <View style={styles.column}>
            <Text style={styles.label}>To</Text>
            <View style={styles.inputBox}>
              <Text style={styles.inputText}>Inches</Text>
            </View>
          </View>
        </View>

        <Text style={styles.label}>Value</Text>
        <View style={styles.inputBox}>
          <Text style={styles.largeInputText}>12.5</Text>
        </View>

        <View style={styles.resultCard}>
          <Text style={styles.resultLabel}>Converted Result</Text>
          <Text style={styles.convertedResultText}>4.92 in</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.quickTitle}>Quick Conversions</Text>

        <View style={styles.quickItem}>
          <Text style={styles.quickItemText}>12.5 cm → 4.92 in</Text>
        </View>

        <View style={styles.quickItem}>
          <Text style={styles.quickItemText}>8 kg → 17.64 lb</Text>
        </View>

        <View style={styles.quickItem}>
          <Text style={styles.quickItemText}>21°C → 69.8°F</Text>
        </View>

        <View style={styles.quickItem}>
          <Text style={styles.quickItemText}>2 m → 6.56 ft</Text>
        </View>
      </View>
    </ScrollView>
  );
}

function GraphsScreen() {
  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.card}>
        <Text style={styles.label}>Equation</Text>
        <Text style={styles.graphEquation}>y = x² - 4</Text>

        <View style={styles.graphBox}>
          <View style={styles.horizontalAxis} />
          <View style={styles.verticalAxis} />
          <View style={styles.fakeCurveLeft} />
          <View style={styles.fakeCurveRight} />
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.label}>x-intercepts</Text>
          <Text style={styles.statValue}>-2, 2</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.label}>Vertex</Text>
          <Text style={styles.statValue}>(0, -4)</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0a0a0a",
  },
  page: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#0a0a0a",
  },
  phone: {
    width: "100%",
    maxWidth: 360,
    height: 720,
    backgroundColor: "#111111",
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#2a2a2a",
    overflow: "hidden",
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 10,
    backgroundColor: "#181818",
  },
  topBarTitle: {
    color: "#a3a3a3",
    fontSize: 12,
  },
  timeText: {
    color: "#a3a3a3",
    fontSize: 12,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 14,
    paddingTop: 8,
    backgroundColor: "#181818",
    borderBottomWidth: 1,
    borderBottomColor: "#2a2a2a",
  },
  appTitle: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "800",
  },
  screenTitle: {
    color: "#a3a3a3",
    fontSize: 15,
    marginTop: 4,
  },
  content: {
    flex: 1,
    backgroundColor: "#111111",
  },
  navButtons: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    padding: 14,
    borderTopWidth: 1,
    borderTopColor: "#2a2a2a",
    backgroundColor: "#181818",
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: "#262626",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "600",
  },
  primaryButton: {
    flex: 1,
    backgroundColor: "#34d399",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#000000",
    fontSize: 15,
    fontWeight: "700",
  },
  counterText: {
    color: "#a3a3a3",
    fontSize: 14,
    fontWeight: "600",
  },
  screenWrapper: {
    flex: 1,
    padding: 16,
  },
  displayCard: {
    backgroundColor: "#181818",
    borderWidth: 1,
    borderColor: "#2a2a2a",
    borderRadius: 24,
    padding: 18,
    minHeight: 140,
    justifyContent: "flex-end",
    marginBottom: 16,
  },
  expressionText: {
    color: "#a3a3a3",
    fontSize: 22,
    textAlign: "right",
  },
  resultText: {
    color: "#ffffff",
    fontSize: 48,
    fontWeight: "700",
    textAlign: "right",
    marginTop: 8,
  },
  keypad: {
    flex: 1,
    justifyContent: "space-between",
  },
  keypadRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  keyButton: {
    width: "23%",
    aspectRatio: 1,
    backgroundColor: "#181818",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#2a2a2a",
    justifyContent: "center",
    alignItems: "center",
  },
  keyButtonText: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "600",
  },
  operatorButton: {
    backgroundColor: "#34d399",
    borderColor: "#34d399",
  },
  operatorButtonText: {
    color: "#000000",
  },
  utilityButton: {
    backgroundColor: "#27272a",
  },
  scrollContent: {
    padding: 16,
  },
  card: {
    backgroundColor: "#181818",
    borderWidth: 1,
    borderColor: "#2a2a2a",
    borderRadius: 24,
    padding: 16,
    marginBottom: 14,
  },
  label: {
    color: "#a3a3a3",
    fontSize: 13,
    marginBottom: 8,
  },
  inputBox: {
    backgroundColor: "#27272a",
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
  },
  inputText: {
    color: "#ffffff",
    fontSize: 16,
  },
  largeInputText: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "700",
  },
  twoColumnRow: {
    flexDirection: "row",
    gap: 12,
  },
  column: {
    flex: 1,
  },
  resultCard: {
    backgroundColor: "#0f2e25",
    borderWidth: 1,
    borderColor: "#2a6b55",
    borderRadius: 18,
    padding: 16,
  },
  resultLabel: {
    color: "#9ae6c8",
    fontSize: 13,
  },
  convertedResultText: {
    color: "#ffffff",
    fontSize: 30,
    fontWeight: "800",
    marginTop: 6,
  },
  quickTitle: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },
  quickItem: {
    backgroundColor: "#27272a",
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
  },
  quickItemText: {
    color: "#ffffff",
    fontSize: 15,
  },
  graphEquation: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 16,
  },
  graphBox: {
    height: 280,
    backgroundColor: "#101010",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#2a2a2a",
    position: "relative",
    overflow: "hidden",
  },
  horizontalAxis: {
    position: "absolute",
    top: "50%",
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: "#525252",
  },
  verticalAxis: {
    position: "absolute",
    left: "50%",
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: "#525252",
  },
  fakeCurveLeft: {
    position: "absolute",
    width: 120,
    height: 160,
    borderTopLeftRadius: 90,
    borderTopRightRadius: 90,
    borderWidth: 4,
    borderColor: "#34d399",
    borderBottomWidth: 0,
    backgroundColor: "transparent",
    left: 48,
    top: 70,
    transform: [{ rotate: "-18deg" }],
  },
  fakeCurveRight: {
    position: "absolute",
    width: 120,
    height: 160,
    borderTopLeftRadius: 90,
    borderTopRightRadius: 90,
    borderWidth: 4,
    borderColor: "#34d399",
    borderBottomWidth: 0,
    backgroundColor: "transparent",
    right: 48,
    top: 70,
    transform: [{ rotate: "18deg" }],
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#181818",
    borderWidth: 1,
    borderColor: "#2a2a2a",
    borderRadius: 20,
    padding: 16,
  },
  statValue: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "700",
    marginTop: 6,
  },
});