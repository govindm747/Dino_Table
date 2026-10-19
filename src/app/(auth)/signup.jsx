
// import { router } from "expo-router";
// import { Formik, validateYupSchema } from 'formik';
// import React from 'react';
// import { Alert, Image,
//          ScrollView,
//          StatusBar, 
//          StyleSheet, 
//          Text, 
//          TextInput, 
//          TouchableOpacity, 
//          View } from "react-native";
        
// import {createUserWithEmailAndPassword, getAuth} from "firebase/auth";
// import { SafeAreaView } from "react-native-safe-area-context";
// import validationSchema from '../../../utils/authSchema';
// import { doc,getFirestore, setDoc } from "firebase/firestore";
// import AsyncStorage from "@react-native-async-storage/async-storage";

// export default function Signup() {
//   const auth = getAuth();
//   const db = getFirestore();
//   const handleSignup=async(values)=>{
//     try {
//       const userCredentials = await createUserWithEmailAndPassword(
//         auth,
//         values.email,
//         values.password
//       )
//       const user =  userCredentials.user;

//       await setDoc(doc(db,"users",user.uid),{
//            email:values.email,
//            createdAt: new Date()
//       });
//     await AsyncStorage.setItem("userEmail", values.email);
//      console.log(user, AsyncStorage.getItem("userEmail"));
//      router.push("/home")
      
//     } catch (error) {
//      if(error.code === "auth/email-already-in-use"){
//       Alert.alert(
//         "Signup Failed",
//         "This email address is already in use. Please use a different email.",
//         [{text: "OK"}]
//       );
//      }
//      else{
//       Alert.alert(
//         "Signup Error",
//         "An unexpected error occurred. Please try again later.",
//         [{text: "OK"}]
//       );
//      }
//     }
//   };
//   return (
//    <SafeAreaView className={`bg-[#2b2b2b]`}>
//          <ScrollView contentContainerStyle={{ height:"100%"}}>
//            <View className="m-2 flex justify-center items-center">
//              <Image 
//                source={require("../../../assets/images/royal-bhoj.png")}
//                style={{ width: 200, height: 100, marginBottom:50, marginTop:45 }}
//              />
//              <Text 
//              className="text-white text-lg text-center font-bold md-10"
//              >Let's get you started!</Text>
              
//               <View className='w-5/6'>
//                <Formik
//                initialValues={{email:'', password:''}}
//                onSubmit={handleSignup}
//                validationSchema={validationSchema}
//                >
//               {({handleChange, handleBlur,handleSubmit,values,errors,touched})=>(
//                 <View className='w-full'>
//                  <Text className='text-[#f49b33] mt-4 mb-2 '>Email</Text>
//                  <TextInput
//                  className="h-10 border border-white rounded px-2 text-white"
//                  placeholder='Enter Your Email'
//                  value={values.email}
//                  onChangeText={handleChange("email")}
//                  onBlur={handleBlur("email")}
//                  keyboardType='email-address' 
//                  />
//                  {touched.email && errors.email && (<Text
//                  className="text-red-500 text-xs mb-2"
//                  >
//                  {errors.email}
//                   </Text>)}
//                    <Text className='text-[#f49b33] mt-4 mb-2 '>Password</Text>
//                  <TextInput
//                  className="h-10 border border-white rounded px-2 text-white"
//                  placeholder='Enter Your Password'
//                  value={values.password}
//                  onChangeText={handleChange("password")}
//                  onBlur={handleBlur("password")}
//                  secureTextEntry
//                  />
//                  {touched.password && errors.password && (<Text
//                  className="text-red-500 text-xs mb-2"
//                  >
//                  {errors.password}
//                   </Text>)}
//                    <TouchableOpacity 
//                   onPress={()=>handleSubmit()}
//               className="p-2 my-2 bg-[#f49b33] text-black rounded-lg mt-10"
//              >
//                <Text className="text-lg font-semibold text-center">Sign Up</Text>
//              </TouchableOpacity>
//                 </View>
//               )}
//                </Formik>
//                <View>
//                 <TouchableOpacity 
//              onPress={()=>router.push("/signin")}
//             className="flex flex-row justify-center mt-5 p-2 items-center"
//             >
//               <Text className="text-white font-semibold ">
//               Already a User?
//               </Text>
//               <Text className="text-[#f49b33] font-semibold underline text-base ">
//                 {" "}Sign In
//               </Text>
//             </TouchableOpacity>
               
//                <Text className="text-center text-base font-semibold mb-4 text-white">
//               <View className="border-b-2 border-[#f49b33] p-2 mb-1 w-24"/> or {""}
//               <View className="border-b-2 border-[#f49b33] p-2 mb-1 w-24"/>
//             </Text>
//               <TouchableOpacity 
//              onPress={()=>router.push("/home")}
//             className="flex flex-row justify-center mb-5 p-2 items-center"
//             >
//               <Text className="text-white font-semibold ">
//               Be a
//               </Text>
//               <Text className="text-[#f49b33] font-semibold underline text-base ">
//               {" "}Guest User
//               </Text>
//             </TouchableOpacity>
//             </View>
//               </View>
//             </View> 
//             <View className="flex-1">
//                 <Image className="w-full h-full " resizeMode="contain"
//                source={require("../../../assets/images/Frame.png")}
//                style={{ width: 440, height: 130, marginBottom:115, marginTop:70 }}
//              />
//            </View>
//               <StatusBar barStyle="light-content" backgroundColor="#2b2b2b" />
//          </ScrollView>
//        </SafeAreaView>
//   )
// }

// const styles = StyleSheet.create({})






import { router } from "expo-router";
import { Formik } from "formik";
import React from "react";
import {
  Alert,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View, 
} from "react-native";

import { createUserWithEmailAndPassword } from "firebase/auth";
import { SafeAreaView } from "react-native-safe-area-context";
import validationSchema from "../../../utils/authSchema";
import { doc, setDoc } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { auth, db } from "../../../config/firebaseConfig";

export default function Signup() {
  const handleGuest = async ()=>{
      await AsyncStorage.setItem("isGuest", "true");
      router.push("/(tabs)/home");
    }
  const handleSignup = async (values) => {
    try {
      const userCredentials = await createUserWithEmailAndPassword(
        auth,
        values.email,
        values.password
      );

      const user = userCredentials.user;

      await setDoc(doc(db, "users", user.uid), {
        email: values.email,
        createdAt: new Date(),
      });

      await AsyncStorage.setItem("userEmail", values.email);
      await AsyncStorage.setItem("isGuest", "false");

      console.log("User created:", user.uid);

      router.replace("/(tabs)/home");
    } catch (error) {
      console.log("SIGNUP ERROR:", error);

      if (error.code === "auth/email-already-in-use") {
        Alert.alert(
          "Signup Failed",
          "This email address is already in use. Please use a different email.",
          [{ text: "OK" }]
        );
      } else {
        Alert.alert(
          "Signup Error",
          error.message || "An unexpected error occurred.",
          [{ text: "OK" }]
        );
      }
    }
  };

  return (
    <SafeAreaView className={`bg-[#2b2b2b]`}>
      <ScrollView contentContainerStyle={{ height: "100%" }}>
        <View className="m-2 flex justify-center items-center">
          <Image
            source={require("../../../assets/images/royal-bhoj.png")}
            style={{
              width: 200,
              height: 100,
              marginBottom: 50,
              marginTop: 45,
            }}
          />

          <Text className="text-white text-lg text-center font-bold md-10">
            Let's get you started!
          </Text>

          <View className="w-5/6">
            <Formik
              initialValues={{ email: "", password: "" }}
              onSubmit={handleSignup}
              validationSchema={validationSchema}
            >
              {({
                handleChange,
                handleBlur,
                handleSubmit,
                values,
                errors,
                touched,
              }) => (
                <View className="w-full">
                  <Text className="text-[#f49b33] mt-4 mb-2">
                    Email
                  </Text>

                  <TextInput
                    className="h-10 border border-white rounded px-2 text-white"
                    placeholder="Enter Your Email"
                    value={values.email}
                    onChangeText={handleChange("email")}
                    onBlur={handleBlur("email")}
                    keyboardType="email-address"
                  />

                  {touched.email && errors.email && (
                    <Text className="text-red-500 text-xs mb-2">
                      {errors.email}
                    </Text>
                  )}

                  <Text className="text-[#f49b33] mt-4 mb-2">
                    Password
                  </Text>

                  <TextInput
                    className="h-10 border border-white rounded px-2 text-white"
                    placeholder="Enter Your Password"
                    value={values.password}
                    onChangeText={handleChange("password")}
                    onBlur={handleBlur("password")}
                    secureTextEntry
                  />

                  {touched.password && errors.password && (
                    <Text className="text-red-500 text-xs mb-2">
                      {errors.password}
                    </Text>
                  )}

                  <TouchableOpacity
                    onPress={handleSubmit}
                    className="p-2 my-2 bg-[#f49b33] text-black rounded-lg mt-10"
                  >
                    <Text className="text-lg font-semibold text-center">
                      Sign Up
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </Formik>

            <View>
              <TouchableOpacity
                onPress={() => router.push("/signin")}
                className="flex flex-row justify-center mt-5 p-2 items-center"
              >
                <Text className="text-white font-semibold">
                  Already a User?
                </Text>

                <Text className="text-[#f49b33] font-semibold underline text-base">
                  {" "}Sign In
                </Text>
              </TouchableOpacity>

              <Text className="text-center text-base font-semibold mb-4 text-white">
                <View className="border-b-2 border-[#f49b33] p-2 mb-1 w-24" />
                {" "}or{" "}
                <View className="border-b-2 border-[#f49b33] p-2 mb-1 w-24" />
              </Text>

              <TouchableOpacity
                onPress={handleGuest}
                className="flex flex-row justify-center mb-5 p-2 items-center"
              >
                <Text className="text-white font-semibold">
                  Be a
                </Text>

                <Text className="text-[#f49b33] font-semibold underline text-base">
                  {" "}Guest User
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View className="flex-1">
          <Image
            className="w-full h-full"
            resizeMode="contain"
            source={require("../../../assets/images/Frame.png")}
            style={{
              width: 440,
              height: 130,
              marginBottom: 115,
              marginTop: 70,
            }}
          />
        </View>

        <StatusBar
          barStyle="light-content"
          backgroundColor="#2b2b2b"
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});