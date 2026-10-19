// import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
// import React, { useEffect, useState } from 'react'
// import { SafeAreaView } from 'react-native-safe-area-context'
// import { useRouter } from 'expo-router';
// import {db} from "../../../config/firebaseConfig";
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { collection, getDocs, query, where } from 'firebase/firestore';

// const history = () => {
//   const [userEmail, setUserEmail] = useState(null);
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const router = useRouter();

//   useEffect(()=>{
//     const fetchUserEmail = async()=>{
//       const email = await AsyncStorage.getItem("userEmail");
//       setUserEmail(email)
//     }
//     fetchUserEmail();
//   },[])

//     const fetchBookings = async() =>{
//       if(userEmail){
//         try {
//           const bookingCollection = collection(db,"bookings");
//           const bookingQuery = query(
//             bookingCollection,
//             where("email","==",userEmail)
//           );
//           const bookingSnapshot = await getDocs(bookingQuery);
//           const bookingList = bookingSnapshot.docs.map((doc)=>({
//             id:doc.id,
//             ...doc.data(),
//           }))
//           setBookings(bookingList);
//           console.log("Data is here:",bookingList,bookingSnapshot);
          
//         } catch (error) {
//           console.log(error)
//           Alert.alert("Error","Cloud not fetch bookings")
//         }
//       }
//       setLoading(false);
//     }
//   useEffect(()=>{
//     fetchBookings()
//   },[userEmail])

//   if(loading){
//     return ( <SafeAreaView className='flex-1 justify-center items-center bg-[#2b2b2b]'>
//       <Text>Loading....</Text>
//     </SafeAreaView>)
//   }
//   return (
//     <SafeAreaView className='flex-1 bg-[#2b2b2b]'>
//         {
//           userEmail ? (
//           <FlatList
//           data={bookings}
//           onRefresh={fetchBookings}
//           refreshing={loading}
//           keyExtractor={(item)=>item.id}
//           renderItem={({item})=>(
//             <View className='p-4 border-b border-[#fb9b33]'>
//               <Text className='text-white'>Date:  {item.date}</Text>
//               <Text className='text-white'>Slot:  {item.slot}</Text>
//               <Text className='text-white'>Guests:  {item.guests}</Text>
//               <Text className='text-white'>Restaurant:  {item?.restaurant}</Text>
//               <Text className='text-white'>Email:  {item.email}</Text>
//             </View>
//           )}
//           contentContainerStyle={{paddingBottom : 20}} 
//           />
//           ):<View className='flex-1 justify-center items-center'>
//             <Text className='text-white mb-4'>
//               Please Sign in to view your booking history
//             </Text>
//             <TouchableOpacity
//             onPress={()=>router.push("/signin")}
//             className='p-2 my-2 bg-[#f49b33] text-black rounded-lg mt-10'
//             >
//               <Text className='text-lg font-semibold text-center'>
//                 Sign In
//               </Text>
//             </TouchableOpacity>
//           </View>
//         }
//     </SafeAreaView>
//   )
// }

// export default history







import {
  Alert,
  FlatList,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { db } from "../../../config/firebaseConfig";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { collection, getDocs, query, where } from 'firebase/firestore';

const history = () => {
  const [userEmail, setUserEmail] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const router = useRouter();

  useEffect(() => {
    const fetchUserEmail = async () => {
      try {
        const email = await AsyncStorage.getItem("userEmail");
        setUserEmail(email);
      } catch (error) {
        console.log("Error fetching email:", error);
        setLoading(false);
      }
    };

    fetchUserEmail();
  }, []);

  const fetchBookings = async () => {
    try {
      if (userEmail) {
        const bookingCollection = collection(db, "bookings");

        const bookingQuery = query(
          bookingCollection,
          where("email", "==", userEmail)
        );

        const bookingSnapshot = await getDocs(bookingQuery);

        const bookingList = bookingSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setBookings(bookingList);
        console.log("Data is here:", bookingList);
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Could not fetch bookings");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (userEmail !== null) {
      fetchBookings();
    }
  }, [userEmail]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchBookings();
  };

  if (loading) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-[#2b2b2b]">
        <ActivityIndicator size="large" color="#f49b33" />
        <Text className="text-white mt-4">Loading your bookings...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#2b2b2b]">

      {/* Header */}
      <View className="px-5 pt-5 pb-6">
        <Text className="text-[#f49b33] text-sm font-semibold tracking-widest">
          ROYAL BHOJ
        </Text>

        <Text className="text-white text-3xl font-bold mt-2">
          Booking History
        </Text>

        <Text className="text-gray-400 text-sm mt-2">
          All your dining reservations in one place.
        </Text>

        {userEmail && (
          <View className="mt-5 bg-[#383838] rounded-xl p-4 flex-row items-center">
            <View className="w-11 h-11 rounded-full bg-[#f49b33] items-center justify-center">
              <Text className="text-[#2b2b2b] text-xl font-bold">
                {userEmail.charAt(0).toUpperCase()}
              </Text>
            </View>

            <View className="ml-3 flex-1">
              <Text className="text-gray-400 text-xs">
                SIGNED IN AS
              </Text>
              <Text className="text-white font-medium mt-1" numberOfLines={1}>
                {userEmail}
              </Text>
            </View>
          </View>
        )}

        {userEmail && (
          <View className="mt-5 flex-row justify-between items-center">
            <Text className="text-white text-lg font-semibold">
              Your Reservations
            </Text>

            <View className="bg-[#f49b33] rounded-full px-3 py-1">
              <Text className="text-[#2b2b2b] font-bold">
                {bookings.length} {bookings.length === 1 ? "Booking" : "Bookings"}
              </Text>
            </View>
          </View>
        )}
      </View>

      {userEmail ? (
        <FlatList
          data={bookings}
          onRefresh={onRefresh}
          refreshing={refreshing}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingBottom: 30,
            flexGrow: 1,
          }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <View className="bg-[#383838] rounded-2xl mb-4 overflow-hidden border border-[#4b4b4b]">

              {/* Card top */}
              <View className="bg-[#414141] px-4 py-3 flex-row justify-between items-center">
                <Text className="text-[#f49b33] text-xs font-bold tracking-wider">
                  RESERVATION #{index + 1}
                </Text>

                <View className="flex-row items-center">
                  <View className="w-2 h-2 rounded-full bg-[#f49b33] mr-2" />
                  <Text className="text-gray-300 text-xs">
                    Saved Booking
                  </Text>
                </View>
              </View>

              {/* Restaurant */}
              <View className="p-4">
                <Text className="text-gray-400 text-xs mb-1">
                  RESTAURANT
                </Text>

                <Text className="text-white text-xl font-bold">
                  {item.restaurant || "Restaurant"}
                </Text>

                <View className="h-px bg-[#515151] my-4" />

                {/* Date and slot */}
                <View className="flex-row mb-4">
                  <View className="flex-1 mr-2 bg-[#2b2b2b] rounded-xl p-3">
                    <Text className="text-gray-400 text-xs mb-2">
                      📅 DATE
                    </Text>
                    <Text className="text-white font-semibold">
                      {item.date || "Not available"}
                    </Text>
                  </View>

                  <View className="flex-1 ml-2 bg-[#2b2b2b] rounded-xl p-3">
                    <Text className="text-gray-400 text-xs mb-2">
                      🕒 TIME SLOT
                    </Text>
                    <Text className="text-white font-semibold">
                      {item.slot || "Not available"}
                    </Text>
                  </View>
                </View>

                {/* Guests */}
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center">
                    <View className="w-10 h-10 rounded-xl bg-[#4b4031] items-center justify-center">
                      <Text className="text-xl">👥</Text>
                    </View>

                    <View className="ml-3">
                      <Text className="text-gray-400 text-xs">
                        TOTAL GUESTS
                      </Text>
                      <Text className="text-white font-semibold mt-1">
                        {item.guests ?? 2} {Number(item.guests ?? 2) === 1 ? "Guest" : "Guests"}
                      </Text>
                    </View>
                  </View>

                  <View className="bg-[#4b4031] px-3 py-2 rounded-lg">
                    <Text className="text-[#f49b33] text-xs font-bold">
                      ROYAL BHOJ
                    </Text>
                  </View>
                </View>

                <View className="h-px bg-[#515151] my-4" />

                <Text className="text-gray-400 text-xs">
                  BOOKED WITH
                </Text>
                <Text className="text-gray-200 text-sm mt-1">
                  {item.email || userEmail}
                </Text>
              </View>
            </View>
          )}
          ListEmptyComponent={
            <View className="flex-1 justify-center items-center px-6 py-16">
              <View className="w-20 h-20 rounded-full bg-[#383838] items-center justify-center">
                <Text className="text-4xl">🍽️</Text>
              </View>

              <Text className="text-white text-xl font-bold mt-5">
                No Bookings Yet
              </Text>

              <Text className="text-gray-400 text-center mt-2 leading-5">
                Your reservations will appear here once you book a table at your favourite restaurant.
              </Text>

              <TouchableOpacity
                onPress={() => router.push("/home")}
                className="bg-[#f49b33] px-6 py-3 rounded-xl mt-6"
                activeOpacity={0.8}
              >
                <Text className="text-[#2b2b2b] font-bold text-base">
                  Explore Restaurants
                </Text>
              </TouchableOpacity>
            </View>
          }
        />
      ) : (
        <View className="flex-1 justify-center items-center px-7">
          <View className="w-24 h-24 rounded-full bg-[#383838] items-center justify-center">
            <Text className="text-5xl">🔐</Text>
          </View>

          <Text className="text-white text-2xl font-bold mt-6 text-center">
            Sign In Required
          </Text>

          <Text className="text-gray-400 text-center mt-3 leading-6">
            Please sign in to view your previous restaurant bookings.
          </Text>

          <TouchableOpacity
            onPress={() => router.push("/signin")}
            className="w-full bg-[#f49b33] py-4 rounded-xl mt-8"
            activeOpacity={0.8}
          >
            <Text className="text-[#2b2b2b] text-center text-base font-bold">
              Sign In to Continue
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

export default history;
