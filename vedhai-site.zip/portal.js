// portal.js
import { auth, provider, db } from "./firebase-config.js";
import {
  signInWithPopup, signOut, onAuthStateChanged,
  createUserWithEmailAndPassword, signInWithEmailAndPassword
} from "firebase/auth";
import {
  doc, setDoc, onSnapshot, collection, addDoc
} from "firebase/firestore";

const googleButton = document.getElementById("google-signin");
const emailForm = document.getElementById("email-login");
const emailRegister = document.getElementById("email-register");
const signoutButton = document.getElementById("signout");
const userInfo = document.getElementById("user-info");
const profileDiv = document.getElementById("profile");
const nameSpan = document.getElementById("name");
const projectInput = document.getElementById("project-link");
const uploadButton = document.getElementById("upload-project");
const portfolioList = document.getElementById("portfolio-list");

googleButton.onclick = () => signInWithPopup(auth, provider);
emailForm.onsubmit = e => {
  e.preventDefault();
  signInWithEmailAndPassword(auth, email.value, password.value).catch(alert);
};
emailRegister.onclick = () => {
  createUserWithEmailAndPassword(auth, email.value, password.value).catch(alert);
};
signoutButton.onclick = () => signOut(auth);

onAuthStateChanged(auth, user => {
  if (user) {
    googleButton.classList.add("hidden");
    emailForm.classList.add("hidden");
    signoutButton.classList.remove("hidden");
    profileDiv.classList.remove("hidden");
    nameSpan.textContent = user.displayName || user.email;
    // Create user doc
    setDoc(doc(db, "students", user.uid), { name: nameSpan.textContent, email: user.email });
    // Subscribe to portfolio
    onSnapshot(collection(db, "students", user.uid, "projects"), snap => {
      portfolioList.innerHTML = "";
      snap.forEach(doc => {
        const li = document.createElement("li");
        li.innerHTML = `<a href="${doc.data().url}" target="_blank">${doc.data().url}</a>`;
        portfolioList.appendChild(li);
      });
    });
  } else {
    googleButton.classList.remove("hidden");
    emailForm.classList.remove("hidden");
    signoutButton.classList.add("hidden");
    profileDiv.classList.add("hidden");
  }
});

uploadButton.onclick = async () => {
  const url = projectInput.value.trim();
  if (!url) return alert("Add your project URL");
  await addDoc(collection(db, "students", auth.currentUser.uid, "projects"), { url, timestamp: Date.now() });
  projectInput.value = "";
};
