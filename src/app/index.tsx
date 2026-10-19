import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { Text, TouchableOpacity,View, StyleSheet, ScrollView, Image, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function Index() {

  const handleGuest = async ()=>{
    await AsyncStorage.setItem("isGuest", "true");
    router.push("/(tabs)/home");
  }
  return (

    <SafeAreaView className={`bg-[#2b2b2b]`}>
      <ScrollView contentContainerStyle={{ height:"100%"}}>
        <View className="m-2 flex justify-center items-center">
          <Image 
            source={require("../../assets/images/royal-bhoj.png")}
            style={{ width: 270, height: 130, marginBottom:125, marginTop:65 }}
          /> 
          <View className="w-3/4 "> 
          <TouchableOpacity 
           onPress={()=> router.push("/signup")}
           className="p-2 my-2 bg-[#f49b33] text-black rounded-lg"
          >
            <Text className="text-lg font-semibold text-center">Sign Up</Text>
          </TouchableOpacity>
          <TouchableOpacity
          onPress={handleGuest}
           className="p-2 my-2 bg-[#2b2b2b] border border-[#f49b33] rounded-lg max-w-fit">
            <Text className="text-lg font-semibold text-center text-[#f49b33]">
              Guest User
            </Text>
          </TouchableOpacity>
          </View>
          <View>
            <Text className="text-center text-base my-4 font-semibold text-white">
              <View className="border-b-2 border-[#f49b33] p-2 mb-1 w-24"/> or {""}
              <View className="border-b-2 border-[#f49b33] p-2 mb-1 w-24"/>
            </Text>
            <TouchableOpacity 
            onPress={()=>router.push("/signin")}
            className="flex flex-row items-center justify-center"
            >
              <Text className="text-white font-semibold ">
              Already a User?
              </Text>
              <Text className="text-[#f49b33] font-semibold underline text-base ">
                Sign In
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View className="flex-1">
             <Image className="w-full h-full " resizeMode="contain"
            source={require("../../assets/images/Frame.png")}
            style={{ width: 440, height: 130, marginBottom:125, marginTop:65 }}
          />
        </View>
           <StatusBar barStyle="light-content" backgroundColor="#2b2b2b" />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
