import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import { bodyParts } from "../constants";

export default function BodyParts() {
  const router = useRouter();
  return (
    <View>
      <Text style={{ fontSize: hp(3) }} className="font-semibold mt-4">
        {"  "}Exercises
      </Text>

      <FlatList
        data={bodyParts}
        numColumns={2}
        keyExtractor={(item) => item.name}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 50, marginTop: 20 }}
        columnWrapperStyle={{
          justifyContent: "space-between",
        }}
        renderItem={({ item, index }) => (
          <BodyPartCard router={router} index={index} item={item} />
        )}
      />
    </View>
  );
}

const BodyPartCard = ({ item, router, index }) => {
  return (
    <View className="mx-3">
      <TouchableOpacity
        onPress={() => router.push({pathname: '/exercises', params: item})}
        style={{ width: wp(44), height: wp(52) }}
        className="flex justify-end mb-4 rounded-[35px] overflow-hidden"
      >
        <Image
          source={item.image}
          className="w-full h-full absolute"
          resizeMode="cover"
        />

        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.9)"]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          className="absolute w-full h-full rounded-[35px]"
        />
        <Text
          style={{ fontSize: hp(2.5) }}
          className="text-white font-semibold text-center mb-4 tracking-wider"
        >
          {item.name}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
