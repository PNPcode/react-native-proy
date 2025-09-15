import { View, Text, Pressable } from "react-native";

export default function PrimerNativeWind() {
  return (
    <View className="flex-1 items-center justify-center bg-green-100">
      <Text className="text-2xl font-bold text-indigo-400 mb-2">
        Mi Primer Componente con NativeWind
      </Text>
      <Pressable className="bg-indigo-700 px-6 py-3 rounded-xl active:bg-green-700">
        <Text className="text-white font-semibold text-lg">Haz clic aquí</Text>
      </Pressable>
      <Pressable className="bg-pink-700 px-6 py-3 rounded-xl active:bg-indigo-700">
        <Text className="text-white font-semibold text-lg">Haz clic aquí</Text>
      </Pressable>
    </View>
  );
}
