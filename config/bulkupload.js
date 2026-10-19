           //     //1.uploading for restaurants

// import { collection, doc, setDoc } from "firebase/firestore";
// import { db } from "./firebaseConfig";
// import {restaurants} from "../store/restaurants"


// const restaurantData = restaurants;

// const uploadData = async ()=>{
//     try {
//         for(let i=0; i<restaurantData.length; i++){
//             const restaurant = restaurantData[i];
//             const docRef = doc(collection(db, "restaurants"),`restaurant_${i+1}`);
//             await setDoc(docRef, restaurant);
//         }
//         console.log("Data uploaded");
//     } catch (e) {
//         console.log("Error uploading data", e);
//     }
// };

// export default uploadData;




//                //2.uploading for carouseImage
// import { collection, doc, setDoc } from "firebase/firestore";
// import { db } from "./firebaseConfig";
// import {carouselImages} from "../store/restaurants"


// const restaurantData = carouselImages;

// const uploadData = async ()=>{
//     try {
//         for(let i=0; i<restaurantData.length; i++){
//             const restaurant = restaurantData[i];
//             const docRef = doc(collection(db, "carousel"),`carousel_${i+1}`);
//             await setDoc(docRef, restaurant);
//         }
//         console.log("Data uploaded");
//     } catch (e) {
//         console.log("Error uploading data", e);
//     }
// };

// export default uploadData;




               //3.uploading for slots
import { collection, doc, setDoc } from "firebase/firestore";
import { db } from "./firebaseConfig";
import {slots} from "../store/restaurants"


const restaurantData = slots;

const uploadData = async ()=>{
    try {
        for(let i=0; i<restaurantData.length; i++){
            const restaurant = restaurantData[i];
            const docRef = doc(collection(db, "slot"),`slot_${i+1}`);
            await setDoc(docRef, restaurant);
        }
        console.log("Data uploaded");
    } catch (e) {
        console.log("Error uploading data", e);
    }
};

export default uploadData;