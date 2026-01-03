import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Image, Text, TouchableOpacity, View } from "react-native";
import 'react-native-reanimated';
import Animated, { FadeInDown } from 'react-native-reanimated';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";


export default function Index() {
  const router = useRouter();

  return (
    <View className="flex-1 flex justify-end ">
      <StatusBar style="light" />
      <Image
        className="h-full w-full absolute"
        source={require("../assets/images/welcome.png")}
      />

      <LinearGradient
        colors={["transparent", "#18181b"]}
        style={{ width: wp(100), height: hp(70) }}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 0.8 }}
        className="flex justify-end pb-16 space-y-8"
      >
        <Animated.View entering={FadeInDown.delay(100).springify()} className="flex items-center">
          <Text
            style={{ fontSize: hp(5) }}
            className="text-white font-bold tracking-widest"
          >
            Best <Text className="text-rose-500">WorkOuts</Text>
          </Text>
          <Text
            style={{ fontSize: hp(2) }}
            className="text-gray-300 text-center px-12"
          >
            Join us to get fit and healthy with the best workout plans tailored
            for you.
          </Text>
        </Animated.View>
        <Animated.View entering={FadeInDown.delay(200).springify()} className="pt-2">
          <TouchableOpacity
            onPress={() => router.push("home")}
            style={{ width: wp(80), height: hp(7) }}
            className="bg-rose-500 flex items-center justify-center mx-auto rounded-full border-[2px] border-neutral-200  "
          >
            <Text
              style={{ fontSize: hp(3) }}
              className="text-white font-bold tracking-widest"
            >
              Get Started
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </LinearGradient>
    </View>
  );
}
