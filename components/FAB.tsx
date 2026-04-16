import { Text, Pressable, StyleSheet } from "react-native";

interface Props {
  label: string;
  onPress?: () => void
  onLongPress?: () => void
}

export default function FAB({
  label,
  onPress,
  onLongPress
}: Props) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        pressed ? { opacity: 0.7 } : { opacity: 1 },
      ]}
      onPress={(onPress)}
      onLongPress={(onLongPress)}
    >
      <Text style={{ color: "white", fontSize: 20 }}>{label}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#65668f",
    minWidth: 68,
    minHeight: 68,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  }
})