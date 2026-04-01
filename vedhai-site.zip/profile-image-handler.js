// ============================================
// PROFILE IMAGE HANDLER - Firebase Storage
// ============================================

import { storage, db, auth } from './firebase-config.js';
import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import { doc, setDoc, getDoc, updateDoc } from "firebase/firestore";

// ============================================
// 1. UPLOAD IMAGE TO FIREBASE STORAGE
// ============================================

export async function uploadProfileImage(file, imageType) {
  try {
    // imageType: 'avatar' or 'cover'
    
    const user = auth.currentUser;
    if (!user) {
      throw new Error("User not authenticated");
    }

    // Show loading state
    showUploadStatus('uploading', imageType);

    // Create file path: profile-images/[uid]/avatar.jpg or cover.jpg
    const timestamp = new Date().getTime();
    const fileName = `${imageType}-${timestamp}.jpg`;
    const filePath = `profile-images/${user.uid}/${fileName}`;

    const storageRef = ref(storage, filePath);

    // Upload file to Firebase Storage
    await uploadBytes(storageRef, file);
    console.log(`✅ ${imageType} uploaded to Firebase Storage`);

    // Get download URL
    const downloadURL = await getDownloadURL(storageRef);
    console.log(`✅ Download URL: ${downloadURL}`);

    // Save URL to Firestore
    await saveImageURLToFirestore(user.uid, imageType, downloadURL);

    // Update UI
    showUploadStatus('success', imageType);
    loadProfileImages(user.uid);

    return downloadURL;

  } catch (error) {
    console.error(`❌ Error uploading ${imageType}:`, error);
    showUploadStatus('error', imageType, error.message);
    throw error;
  }
}

// ============================================
// 2. SAVE IMAGE URL TO FIRESTORE
// ============================================

export async function saveImageURLToFirestore(uid, imageType, downloadURL) {
  try {
    const userRef = doc(db, "users", uid);

    // Check if user document exists
    const userDoc = await getDoc(userRef);

    if (userDoc.exists()) {
      // Update existing document
      if (imageType === 'avatar') {
        await updateDoc(userRef, {
          photoURL: downloadURL,
          photoUpdatedAt: new Date().toISOString()
        });
      } else if (imageType === 'cover') {
        await updateDoc(userRef, {
          coverPhotoURL: downloadURL,
          coverUpdatedAt: new Date().toISOString()
        });
      }
    } else {
      // Create new document
      const userData = {
        uid: uid,
        createdAt: new Date().toISOString()
      };

      if (imageType === 'avatar') {
        userData.photoURL = downloadURL;
        userData.photoUpdatedAt = new Date().toISOString();
      } else if (imageType === 'cover') {
        userData.coverPhotoURL = downloadURL;
        userData.coverUpdatedAt = new Date().toISOString();
      }

      await setDoc(userRef, userData);
    }

    console.log(`✅ ${imageType} URL saved to Firestore`);

  } catch (error) {
    console.error(`❌ Error saving to Firestore:`, error);
    throw error;
  }
}

// ============================================
// 3. LOAD PROFILE IMAGES FROM FIRESTORE
// ============================================

export async function loadProfileImages(uid) {
  try {
    const userRef = doc(db, "users", uid);
    const userDoc = await getDoc(userRef);

    let avatar = null;
    let cover = null;

    if (userDoc.exists()) {
      const userData = userDoc.data();
      avatar = userData.photoURL || null;
      cover = userData.coverPhotoURL || null;

      console.log(`✅ Profile images loaded from Firestore`);
    } else {
      console.log(`⚠️ User document not found in Firestore`);
    }

    // Display images in UI
    displayProfileImages(avatar, cover);

    return { avatar, cover };

  } catch (error) {
    console.error(`❌ Error loading profile images:`, error);
    displayProfileImages(null, null); // Show defaults
  }
}

// ============================================
// 4. DISPLAY IMAGES IN UI
// ============================================

function displayProfileImages(avatarUrl, coverUrl) {
  // Avatar image
  const avatarImg = document.getElementById('profile-avatar-img');
  if (avatarImg) {
    avatarImg.src = avatarUrl || 'assets/images/logo/default-avatar.png';
    avatarImg.style.opacity = '1';
  }

  // Cover image
  const coverImg = document.getElementById('profile-cover-img');
  if (coverImg) {
    coverImg.src = coverUrl || 'assets/images/logo/default-cover.jpg';
    coverImg.style.opacity = '1';
  }

  // Update status
  const statusEl = document.getElementById('profile-status');
  if (statusEl) {
    statusEl.textContent = 'Profile loaded successfully! ✅';
    statusEl.style.color = '#00C9A7';
  }
}

// ============================================
// 5. FILE INPUT HANDLERS
// ============================================

export function setupImageUploadListeners() {
  // Avatar upload
  const avatarInput = document.getElementById('avatar-file-input');
  if (avatarInput) {
    avatarInput.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (file) {
        validateAndUploadImage(file, 'avatar');
      }
    });
  }

  // Cover upload
  const coverInput = document.getElementById('cover-file-input');
  if (coverInput) {
    coverInput.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (file) {
        validateAndUploadImage(file, 'cover');
      }
    });
  }

  // Avatar upload button trigger
  const avatarBtn = document.getElementById('change-avatar-btn');
  if (avatarBtn) {
    avatarBtn.addEventListener('click', () => {
      avatarInput?.click();
    });
  }

  // Cover upload button trigger
  const coverBtn = document.getElementById('change-cover-btn');
  if (coverBtn) {
    coverBtn.addEventListener('click', () => {
      coverInput?.click();
    });
  }
}

// ============================================
// 6. VALIDATE FILE BEFORE UPLOAD
// ============================================

function validateAndUploadImage(file, imageType) {
  // Check file size (max 5MB)
  const MAX_SIZE = 5 * 1024 * 1024; // 5MB
  if (file.size > MAX_SIZE) {
    showUploadStatus('error', imageType, 'File size must be less than 5MB');
    return;
  }

  // Check file type
  if (!file.type.startsWith('image/')) {
    showUploadStatus('error', imageType, 'Please select a valid image file');
    return;
  }

  // Upload
  uploadProfileImage(file, imageType);
}

// ============================================
// 7. SHOW UPLOAD STATUS MESSAGES
// ============================================

function showUploadStatus(status, imageType, message = '') {
  const statusEl = document.getElementById('profile-status');
  if (!statusEl) return;

  const capitalType = imageType.charAt(0).toUpperCase() + imageType.slice(1);

  if (status === 'uploading') {
    statusEl.textContent = `⏳ Uploading ${capitalType}...`;
    statusEl.style.color = '#00C9A7';
  } else if (status === 'success') {
    statusEl.textContent = `✅ ${capitalType} uploaded successfully!`;
    statusEl.style.color = '#00C9A7';
    // Auto-hide after 3 seconds
    setTimeout(() => {
      statusEl.textContent = '';
    }, 3000);
  } else if (status === 'error') {
    statusEl.textContent = `❌ Error: ${message}`;
    statusEl.style.color = '#FF6B6B';
  }
}

// ============================================
// 8. DELETE OLD IMAGE FROM STORAGE (Optional)
// ============================================

export async function deleteOldImage(uid, imageType) {
  try {
    const userRef = doc(db, "users", uid);
    const userDoc = await getDoc(userRef);

    if (!userDoc.exists()) return;

    const userData = userDoc.data();
    const field = imageType === 'avatar' ? 'photoURL' : 'coverPhotoURL';
    const oldUrl = userData[field];

    if (oldUrl) {
      // Extract file path from URL (complex, skip for now)
      console.log(`ℹ️ Old ${imageType} image exists. Consider deleting manually.`);
    }

  } catch (error) {
    console.error(`❌ Error deleting old image:`, error);
  }
}

// ============================================
// 9. INITIALIZE ON LOGIN
// ============================================

export function initializeProfileImages() {
  const user = auth.currentUser;
  if (user) {
    console.log(`🔄 Loading profile images for ${user.uid}...`);
    loadProfileImages(user.uid);
    setupImageUploadListeners();
  }
}

// Export for use in HTML
window.uploadProfileImage = uploadProfileImage;
window.loadProfileImages = loadProfileImages;
window.setupImageUploadListeners = setupImageUploadListeners;
window.initializeProfileImages = initializeProfileImages;
