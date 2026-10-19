
import { router } from "expo-router";
import { Formik } from 'formik';
import React from 'react';
import { Alert, Image, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import validationSchema from '../../../utils/authSchema';
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth , db} from "../../../config/firebaseConfig";
import { doc, getDoc, setDoc } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Signin() {

  const handleGuest = async ()=>{
      await AsyncStorage.setItem("isGuest", "true");
      router.push("/(tabs)/home");
    }

  const handleSignin = async (values) => {
     try {
       const userCredentials = await signInWithEmailAndPassword(
         auth,
         values.email,
         values.password
       );
 
       const user = userCredentials.user;
 
       const userDoc = await getDoc(doc(db, "users", user.uid));
       if(userDoc.exists()){
        console.log("User data:",userDoc.data());
       await AsyncStorage.setItem("userEmail", values.email); 
        await AsyncStorage.setItem("isGuest", "false");
       router.push("/(tabs)/home");       
       }else{
        console.log("No such Doc");
       }
    //   console.log("User created:", user.uid);
     } catch (error) {
       console.log("SIGNUP ERROR:", error);
 
       if (error.code === "auth/invalid-credential") {
         Alert.alert(
           "SignIn Failed!",
           "Incorrect password. Please try again.",
           [{ text: "OK" },]
         );
       } else {
         Alert.alert(
           "SignIn Error",
           error.message || "An unexpected error occurred.",
           [{ text: "OK" }]
         );
       }
     }
   };
  return (
   <SafeAreaView className={`bg-[#2b2b2b]`}>
         <ScrollView contentContainerStyle={{ height:"100%"}}>
           <View className="m-2 flex justify-center items-center">
             <Image 
               source={require("../../../assets/images/royal-bhoj.png")}
               style={{ width: 200, height: 100, marginBottom:50, marginTop:45 }}
             />
             <Text 
             className="text-white text-lg text-center font-bold md-10"
             >Let's get you started!</Text>
              
              <View className='w-5/6'>
               <Formik
               initialValues={{email:'', password:''}}
               onSubmit={handleSignin}
               validationSchema={validationSchema}
               >
              {({handleChange, handleBlur,handleSubmit,values,errors,touched})=>(
                <View className='w-full'>
                 <Text className='text-[#f49b33] mt-4 mb-2 '>Email</Text>
                 <TextInput
                 className="h-10 border border-white rounded px-2 text-white"
                 placeholder='Enter Your Email'
                 value={values.email}
                 onChangeText={handleChange("email")}
                 onBlur={handleBlur("email")}
                 keyboardType='email-address' 
                 />
                 {touched.email && errors.email && (<Text
                 className="text-red-500 text-xs mb-2"
                 >
                 {errors.email}
                  </Text>)}
                   <Text className='text-[#f49b33] mt-4 mb-2 '>Password</Text>
                 <TextInput
                 className="h-10 border border-white rounded px-2 text-white"
                 placeholder='Enter Your Password'
                 value={values.password}
                 onChangeText={handleChange("password")}
                 onBlur={handleBlur("password")}
                 secureTextEntry
                 />
                 {touched.password && errors.password && (<Text
                 className="text-red-500 text-xs mb-2"
                 >
                 {errors.password}
                  </Text>)}
                   <TouchableOpacity 
                  onPress={()=>handleSubmit()}
              className="p-2 my-2 bg-[#f49b33] text-black rounded-lg mt-10"
             >
               <Text className="text-lg font-semibold text-center">Sign In</Text>
             </TouchableOpacity>
                </View>
              )}
               </Formik>
                     <View>
                      <TouchableOpacity 
             onPress={()=>router.push("/signup")}
            className="flex flex-row justify-center mt-5 p-2 items-center"
            >
              <Text className="text-white font-semibold ">
              New User?
              </Text>
              <Text className="text-[#f49b33] font-semibold underline text-base ">
                Sign Up
              </Text>
            </TouchableOpacity>
                       <Text className="text-center text-base font-semibold mb-4 text-white">
                      <View className="border-b-2 border-[#f49b33] p-2 mb-1 w-24"/> or {""}
                      <View className="border-b-2 border-[#f49b33] p-2 mb-1 w-24"/>
                    </Text>
                      <TouchableOpacity 
                     onPress={handleGuest}
                    className="flex flex-row justify-center mb-5 p-2 items-center"
                    >
                      <Text className="text-white font-semibold ">
                      Be a
                      </Text>
                      <Text className="text-[#f49b33] font-semibold underline text-base ">
                      {" "}Guest User
                      </Text>
                    </TouchableOpacity>
                    </View>
              </View>
            </View> 
            <View className="flex-1">
                <Image className="w-full h-full " resizeMode="contain"
               source={require("../../../assets/images/Frame.png")}
               style={{ width: 440, height: 130, marginBottom:115, marginTop:70 }}
             />
           </View>
              <StatusBar barStyle="light-content" backgroundColor="#2b2b2b" />
         </ScrollView>
       </SafeAreaView>
  )
}

const styles = StyleSheet.create({})