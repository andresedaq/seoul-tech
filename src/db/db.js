import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAV-jUdwNXiaz6erTkDNuuHUIPkccPPIcU",
  authDomain: "seoul-tech.firebaseapp.com",
  projectId: "seoul-tech",
  storageBucket: "seoul-tech.firebasestorage.app",
  messagingSenderId: "1063103136664",
  appId: "1:1063103136664:web:429ccc3904d875897f61ed"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export default db;