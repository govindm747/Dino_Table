import { Stack } from "expo-router";
import "../../global.css";

export default function RootLayout() {
  return <Stack >
    <Stack.Screen name="index" options={{headerShown:false}}/>
     <Stack.Screen name="(tabs)" options={{headerShown:false}}/>
  <Stack.Screen name="(auth)/signup" options={{headerShown:false}}/>
  <Stack.Screen name="(auth)/signin" options={{headerShown:false}}/>
  <Stack.Screen   name="restaurant/[restaurant]" options={{headerShown:false}}/>
  </Stack>;
}