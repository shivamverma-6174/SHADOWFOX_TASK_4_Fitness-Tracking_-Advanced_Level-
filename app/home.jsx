import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { Image, Text, View } from "react-native";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import { SafeAreaView } from "react-native-safe-area-context";
import BodyParts from "../components/BodyParts";
import ImageSlider from "../components/ImageSlider";

export default function Home() {
  return (
    <SafeAreaView className="flex-1 bg-white space-y-5">
      <StatusBar style="light" />

      {/* PuntchLine and Avatar */}
      <View className="flex-row justify-between items-center mx-5">
        <View className="space-y-2">
          <Text
            style={{ fontSize: hp(4.5) }}
            className="font-bold tracking-wider text-neutral-700"
          >
            READY TO
          </Text>
          <Text
            style={{ fontSize: hp(4.5) }}
            className="font-bold tracking-wider text-rose-700"
          >
            WORKOUT
          </Text>
        </View>
        <View className="flex justify-center items-center space-y-2 gap-2">
          <Image
            source={require("../assets/images/avatar.png")}
            style={{ width: hp(6), height: hp(6) }}
            className="rounded-full"
          />
          <View className="bg-neutral-200 rounded-full flex justify-center items-center border-[3px] border-neutral-300 "
          style={{ width: hp(5.5), height: hp(5.5) }}>
            <Ionicons
              name="notifications"
              size={hp(3)}
              color="gray"
            />
          </View>
        </View>
      </View>

      {/* Image SLider */}
      <View >
        <ImageSlider />
      </View>

      <View className="flex-1">
        <BodyParts />
      </View>
    </SafeAreaView>
  );
}
