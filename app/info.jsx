import { ScrollView, StyleSheet, Text, View } from "react-native";

const SECTIONS = [
  {
    title: "Desenvolvedores (Nome/RA)",
    content: `
        Rafael Noll / 1134242
        Brayan Vanz / 1134860
        Jean Hefler / 1134434
        Bernardo Gatto / 1134716,
    `,
  },
];

export default function InfoScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {SECTIONS.map((section) => (
        <View key={section.title} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <Text style={styles.sectionContent}>{section.content}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    gap: 24,
  },
  section: {
    gap: 6,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#999",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  sectionContent: {
    fontSize: 15,
    color: "#b8b8b8",
    lineHeight: 22,
  },
});
