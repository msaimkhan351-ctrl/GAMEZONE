import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyAkqMQ3B3jOAg-Fe1Tx0G61fq4Iiiz7EU8",
    authDomain: "gamezone-9eeb4.firebaseapp.com",
    databaseURL: "https://gamezone-9eeb4-default-rtdb.firebaseio.com",
    projectId: "gamezone-9eeb4",
    storageBucket: "gamezone-9eeb4.firebasestorage.app",
    messagingSenderId: "962332022006",
    appId: "1:962332022006:web:c60162ea1c354d3dd7c8d7"
};

const app = initializeApp(firebaseConfig);

export const database = getDatabase(app);
export const auth = getAuth(app);