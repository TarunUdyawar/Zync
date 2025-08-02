import { Image, Text, View } from "react-native";
import Colors from "./Data/Colors";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";
import { useEffect } from "react";
import { router } from "expo-router";

export default function Index() {
  useEffect(() => {
    setTimeout(() => {
      router.replace("/(auth)/SignUp");
    }, 3000);
  }, []);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: Colors.backgroundDark,
      }}
    >
      <Animated.Image
        entering={FadeInDown.delay(1000).springify().damping(13)}
        source={require("../assets/images/splash.png")}
        style={{
          height: 250,
          width: 250,
        }}
      />
    </View>
  );
}
