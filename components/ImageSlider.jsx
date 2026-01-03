import { Image, View } from "react-native";
import Carousel from "react-native-reanimated-carousel";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import { sliderImages } from "../constants";

export default function ImageSlider() {
  return (
    <View className="mt-8" style={{ height: hp(25) }}>
      <Carousel
        loop
        width={wp(100)}
        height={hp(25)}
        autoPlay={true}
        data={sliderImages}
        scrollAnimationDuration={1000}
        autoPlayInterval={800}
        renderItem={({ item }) => (
          <View style={{ 
            width: wp(80), 
            height: hp(25),
            justifyContent: 'center',
            alignItems: 'center',
            marginHorizontal: wp(10)
          }}>
            <Image
              source={item}
              style={{ 
                width: '100%', 
                height: '100%', 
                borderRadius: 20 
              }}
              resizeMode="cover"
            />
          </View>
        )}
      />
    </View>
  )
}