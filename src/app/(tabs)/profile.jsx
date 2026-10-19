// import {Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
// import React, { useEffect, useState } from 'react'
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useRouter } from 'expo-router';
// import { signOut } from 'firebase/auth';
// import { auth } from '../../../config/firebaseConfig';

// export default function profile() {
//   const router = useRouter();
//   const [userEmail, setUserEmail]= useState(null);
//   useEffect(()=>{
//     const fetchUserEmail = async()=>{
//       const email = await AsyncStorage.getItem("userEmail")
//       setUserEmail(email)
//     }
//     fetchUserEmail();
//   },[])
//   const handleLogout =async()=>{
//    try {
//     await signOut(auth)
//     await AsyncStorage.removeItem("userEmail")
//     setUserEmail(null);

//     Alert.alert("Logged out","You have been logged out");
//     router.push("/(auth)/signin");
//    } catch (error) {
//     Alert.alert("Logged Error","Error while loging out Successfully")
//    }
//   }
//   const handleSignup = ()=>{
//   router.push("/(auth)/signup");
//   }
//   return (
//     <View className='flex-1 justify-center items-center bg-[#2b2b2b]'>
//       <Text className='text-xl text-[#f49b33] font-semibolod mb-4'>User Profile</Text>
//       {
//         userEmail ? (<>
//         <Text className='text-white text-lg mb-6'>Email: {userEmail}</Text>
//         <TouchableOpacity
//         onPress={handleLogout}
//         className='p-2 my-2 bg-[#f49b33] text-black rounded-lg mt-10'
//         > 
//         <Text className='text-lg font-semibold text-center'>
//           LOg Out
//         </Text>

//         </TouchableOpacity>
//         </>): (<>
//         <TouchableOpacity
//         onPress={handleSignup}
//         className='p-2 my-2 bg-[#f49b33] text-black rounded-lg mt-10'
//         > 
//         <Text className='text-lg font-semibold text-center'>
//           Sign Up
//         </Text>

//         </TouchableOpacity>
//         </>)
//       }
//     </View>
//   )
// }

// const styles = StyleSheet.create({})






import {
  Alert,
  Text,
  TouchableOpacity,
  View,
  StatusBar,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import { auth } from '../../../config/firebaseConfig';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function profile() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState(null);

  useEffect(() => {
    const fetchUserEmail = async () => {
      const email = await AsyncStorage.getItem('userEmail');
      setUserEmail(email);
    };

    fetchUserEmail();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      await AsyncStorage.removeItem('userEmail');
      setUserEmail(null);

      Alert.alert('Logged out', 'You have been logged out');
      router.push('/(auth)/signin');
    } catch (error) {
      Alert.alert(
        'Logout Error',
        'Error while logging out. Please try again.'
      );
    }
  };

  const handleSignup = () => {
    router.push('/(auth)/signup');
  };

  return (
    <SafeAreaView className="flex-1 bg-[#2b2b2b]">
      <StatusBar barStyle="light-content" backgroundColor="#2b2b2b" />

      {/* Header */}
      <View className="px-6 pt-6 pb-5">
        <Text className="text-[#f49b33] text-sm font-bold tracking-[3px]">
          ROYAL BHOJ
        </Text>

        <Text className="text-white text-3xl font-bold mt-3">
          My Profile
        </Text>

        <Text className="text-gray-400 text-sm mt-2">
          Manage your account and preferences
        </Text>
      </View>

      {/* Profile Card */}
      <View className="mx-5 mt-5 bg-[#383838] rounded-3xl p-6 items-center border border-[#4a4a4a]">

        {/* Avatar */}
        <View className="w-24 h-24 rounded-full bg-[#f49b33] items-center justify-center">
          <Text className="text-[#2b2b2b] text-4xl font-bold">
            {userEmail ? userEmail.charAt(0).toUpperCase() : 'G'}
          </Text>
        </View>

        <Text className="text-white text-xl font-bold mt-5">
          {userEmail ? 'Welcome Back!' : 'Welcome to Royal Bhoj'}
        </Text>

        <Text className="text-gray-400 text-sm mt-2 text-center">
          {userEmail
            ? 'Your dining journey starts here.'
            : 'Sign up to enjoy your dining experience.'}
        </Text>

        {userEmail ? (
          <>
            {/* Email */}
            <View className="w-full bg-[#2b2b2b] rounded-2xl p-4 mt-6">
              <Text className="text-gray-400 text-xs font-semibold mb-2">
                EMAIL ADDRESS
              </Text>

              <Text className="text-white text-base" numberOfLines={2}>
                {userEmail}
              </Text>
            </View>

            {/* Logout */}
            <TouchableOpacity
              onPress={handleLogout}
              activeOpacity={0.8}
              className="w-full bg-[#f49b33] rounded-xl py-4 mt-6"
            >
              <Text className="text-[#2b2b2b] text-center text-base font-bold">
                Log Out
              </Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            onPress={handleSignup}
            activeOpacity={0.8}
            className="w-full bg-[#f49b33] rounded-xl py-4 mt-6"
          >
            <Text className="text-[#2b2b2b] text-center text-base font-bold">
              Create Account / Sign Up
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Footer */}
      <View className="mt-auto items-center pb-6 pt-8">
        <Text className="text-[#f49b33] text-sm font-semibold">
          ROYAL BHOJ
        </Text>

        <Text className="text-gray-500 text-xs mt-2">
          Good Food. Great Company.
        </Text>
      </View>
    </SafeAreaView>
  );
}