
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut} from "firebase/auth"
import {addDoc,collection, getFirestore} from "firebase/firestore"


const firebaseConfig = {
  apiKey: "AIzaSyD4jN-UcYT-lq9HV9yu-9o1KsrQUOIG3Ec",
  authDomain: "netflix-clone-f6b6f.firebaseapp.com",
  projectId: "netflix-clone-f6b6f",
  storageBucket: "netflix-clone-f6b6f.firebasestorage.app",
  messagingSenderId: "833430366043",
  appId: "1:833430366043:web:f13b885b1d6e8134addc7e",
  measurementId: "G-M8ER040F35"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth=getAuth(app);
const db =getFirestore(app);

const signup =async(name,email ,password)=>{
    try{
        const res = await createUserWithEmailAndPassword(auth,email,password);
        const user=res.user;
        await addDoc(collection(db,'user'),{
            uid:user.uid,
            name,
            authProvider:"local",
            email,
        })
    }catch(error){
        console.log(error)
        alert(error)
    }
}

const login=async(email,password)=>{
    try{
        signInWithEmailAndPassword(auth,email,password)
    }catch (error){
        console.log(error)
        alert(error)
    }
}

const logout=async()=>{
    signOut(auth)
}

export {auth,db,signup,login,logout}
