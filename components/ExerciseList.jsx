import { useRouter } from 'expo-router';
import { FlatList, Text, TouchableOpacity, View } from "react-native";


export default function ExerciseList({ data }) {
  
  const router = useRouter();
  return (
    <View>              
           <FlatList
                data={data}
                numColumns={2}
                keyExtractor={item => item.name}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 60, marginTop: 20 }}
                columnWrapperStyle={{
                  justifyContent: "space-between",
                }}
                renderItem={({ item, index }) => <ExerciseCard router={router} item={item} index={index} />}
              />
        </View>
  )
}


const ExerciseCard = ({ item, router , index}) => {
  console.log(item.bodyPart);
  
  return (      
     <TouchableOpacity >
      <View >
        <Text>{item.bodyPart}ExerciseCard</Text>
      </View>
     </TouchableOpacity>
  );
};