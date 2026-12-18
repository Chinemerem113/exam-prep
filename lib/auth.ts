


import { 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    signOut, 
    sendPasswordResetEmail, 
    updateProfile, 
    deleteUser,
    onAuthStateChanged,
    type User 
} from "firebase/auth";

import { 
    doc, 
    setDoc, 
    getDoc, 
    serverTimestamp 
} from "firebase/firestore";

import { db, auth } from "./firebase";

import type { DocumentData } from "firebase/firestore";
import { callbackify } from "util";

//STUDENT REGISTRATION
export const registerUser = async (
    fullName: string,
    email: string,
    password: string,
    matricNumber: string,
    faculty: string,
    department: string,
): Promise<User> => {

    // Create Authentication account
    const credential = await createUserWithEmailAndPassword(
        auth,
        email.trim().toLowerCase(),
        password,
    );

    // Get the authenticated student
    const user = credential.user;

    // Update student's authentication profile
    await updateProfile(user, {
        displayName: fullName.trim(),
    });

    // Save student information in firestore
    await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        fullName: fullName.trim(),
        email: user.email,
        matricNumber: matricNumber.trim(),
        faculty,
        department,
        role: "student",
        createdAt: serverTimestamp(),
    });

    // Return Authenticated User
    return user;
};

// student Login
export const loginUser = async (
    email: string,
    password: string,
): Promise<User> => {
    const credential = await signInWithEmailAndPassword(
        auth,
        email.trim().toLowerCase(),
        password
    );

    return credential.user;
};

//Student Logout
export const logoutUser = async ():
Promise<void> => {
    await signOut(auth);
};

//Password Recovery
export const resetPassword = async (
    email: string
): Promise<void> => {
    await sendPasswordResetEmail(
        auth,
        email.trim().toLowerCase()
    );
};

//Get Student's Profile
export const getUserProfile = async (
    uid: string
): Promise<DocumentData | null> => {
    const userRef = doc(db, "users", uid);

    const userSnapshot = await getDoc(userRef);

    if (!userSnapshot.exists()) {
        return null;
    }

    return userSnapshot.data();
}

//Listen for Firebase Authentication
export const subscribeToAuthChanges = (
    callback: (user: User | null) => void
) => {
    return onAuthStateChanged(auth, callback);
};