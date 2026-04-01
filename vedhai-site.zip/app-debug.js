// app-debug.js - Diagnostic Version with Extensive Logging

// On-screen logging
let clickCount = 0;
const logs = [];

function log(message, type = 'info') {
  const timestamp = new Date().toLocaleTimeString();
  const logEntry = { timestamp, message, type };
  logs.unshift(logEntry);
  
  if (logs.length > 50) {
    logs.pop();
  }
  
  // Console
  const emoji = {
    info: 'ℹ️',
    success: '✅',
    error: '❌',
    warning: '⚠️'
  };
  console.log(`${emoji[type]} [${timestamp}] ${message}`);
  
  // On-screen
  const consoleOutput = document.getElementById('console-output');
  if (consoleOutput) {
    const div = document.createElement('div');
    div.className = `log-entry log-${type}`;
    div.innerHTML = `<span class="log-timestamp">${timestamp}</span>${message}`;
    consoleOutput.appendChild(div);
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
  }
}

function updateStatus(elementId, text, success) {
  const el = document.getElementById(elementId);
  if (el) {
    el.textContent = text;
    el.className = `status-value ${success ? 'status-success' : 'status-error'}`;
  }
}

log('🚀 Starting VedhAI Diagnostic Mode', 'info');

// Step 1: Check if Firebase SDK is available
log('Step 1: Checking Firebase SDK availability...', 'info');

let firebaseModule, authModule, firestoreModule;
let app, auth, db, googleProvider;
let firebaseReady = false;

try {
  // Import Firebase
  log('Importing Firebase modules from CDN...', 'info');
  
  Promise.all([
    import('https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js'),
    import('https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js'),
    import('https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js')
  ]).then(([firebaseApp, firebaseAuth, firebaseFirestore]) => {
    log('✅ Firebase modules imported successfully', 'success');
    updateStatus('status-sdk', '✅ Loaded', true);
    
    firebaseModule = firebaseApp;
    authModule = firebaseAuth;
    firestoreModule = firebaseFirestore;
    
    // Step 2: Initialize Firebase
    log('Step 2: Initializing Firebase...', 'info');
    
    const firebaseConfig = {
      apiKey: "AIzaSyDO7nyNyc_j-EPVMxc_W20JD10CMjxr8oU",
      authDomain: "vedhai-student-portal.firebaseapp.com",
      projectId: "vedhai-student-portal",
      storageBucket: "vedhai-student-portal.firebasestorage.app",
      messagingSenderId: "170454057981",
      appId: "1:170454057981:web:1e6c11295cb3b492354f94",
      measurementId: "G-SDEM7CWW6Y"
    };
    
    log('Firebase config loaded for project: ' + firebaseConfig.projectId, 'info');
    
    try {
      app = firebaseModule.initializeApp(firebaseConfig);
      log('✅ Firebase app initialized', 'success');
      updateStatus('status-init', '✅ Initialized', true);
      
      // Step 3: Get Auth instance
      log('Step 3: Getting Auth instance...', 'info');
      auth = authModule.getAuth(app);
      log('✅ Auth instance created', 'success');
      updateStatus('status-auth', '✅ Ready', true);
      
      // Step 4: Create Google Provider
      log('Step 4: Creating GoogleAuthProvider...', 'info');
      googleProvider = new authModule.GoogleAuthProvider();
      log('✅ GoogleAuthProvider created', 'success');
      updateStatus('status-provider', '✅ Ready', true);
      
      firebaseReady = true;
      log('🎉 Firebase is fully ready!', 'success');
      
      // Set up auth state observer
      authModule.onAuthStateChanged(auth, (user) => {
        if (user) {
          log('✅ User is signed in: ' + user.email, 'success');
        } else {
          log('👤 No user signed in', 'info');
        }
      });
      
    } catch (error) {
      log('❌ Firebase initialization failed: ' + error.message, 'error');
      log('Error details: ' + JSON.stringify(error), 'error');
      updateStatus('status-init', '❌ Failed', false);
    }
    
  }).catch((error) => {
    log('❌ Failed to import Firebase modules', 'error');
    log('Error: ' + error.message, 'error');
    updateStatus('status-sdk', '❌ Failed', false);
  });
  
} catch (error) {
  log('❌ Critical error in Firebase setup: ' + error.message, 'error');
}

// Step 5: Check DOM and Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  log('📱 DOM Content Loaded', 'info');
  
  // Check for Google button
  const googleBtn = document.getElementById('google-signin-btn');
  const testClickBtn = document.getElementById('test-click');
  const testFirebaseBtn = document.getElementById('test-firebase');
  
  if (googleBtn) {
    log('✅ Google Sign-In button found in DOM', 'success');
    updateStatus('status-button', '✅ Found', true);
    
    // Test if button is clickable
    const rect = googleBtn.getBoundingClientRect();
    const isVisible = rect.width > 0 && rect.height > 0;
    log(`Button dimensions: ${rect.width}x${rect.height}`, 'info');
    log(`Button is ${isVisible ? 'visible' : 'hidden'}`, isVisible ? 'success' : 'error');
    updateStatus('status-clickable', isVisible ? '✅ Yes' : '❌ Hidden', isVisible);
    
    // Attach click listener
    log('Attaching click event listener to Google button...', 'info');
    
    googleBtn.addEventListener('click', async function(e) {
      clickCount++;
      document.getElementById('status-clicks').textContent = clickCount;
      
      log('🖱️ GOOGLE BUTTON CLICKED! (Click #' + clickCount + ')', 'success');
      log('Event target: ' + e.target.tagName, 'info');
      log('Button ID: ' + e.target.id, 'info');
      
      if (!firebaseReady) {
        log('❌ Firebase not ready yet. Cannot sign in.', 'error');
        return;
      }
      
      if (!auth) {
        log('❌ Auth instance is null', 'error');
        return;
      }
      
      if (!googleProvider) {
        log('❌ GoogleAuthProvider is null', 'error');
        return;
      }
      
      log('Firebase is ready, attempting sign-in...', 'info');
      
      try {
        log('Calling signInWithPopup...', 'info');
        const result = await authModule.signInWithPopup(auth, googleProvider);
        
        log('✅ Sign-in successful!', 'success');
        log('User email: ' + result.user.email, 'success');
        log('User name: ' + result.user.displayName, 'success');
        log('User UID: ' + result.user.uid, 'success');
        
      } catch (error) {
        log('❌ Sign-in failed!', 'error');
        log('Error code: ' + error.code, 'error');
        log('Error message: ' + error.message, 'error');
        
        if (error.code === 'auth/popup-closed-by-user') {
          log('⚠️ User closed the popup', 'warning');
        } else if (error.code === 'auth/popup-blocked') {
          log('⚠️ Popup was blocked by browser', 'warning');
        } else if (error.code === 'auth/unauthorized-domain') {
          log('⚠️ Domain not authorized in Firebase Console', 'warning');
          log('Add this domain: ' + window.location.hostname, 'warning');
        } else {
          log('Full error object: ' + JSON.stringify(error, null, 2), 'error');
        }
      }
    });
    
    log('✅ Click listener attached successfully', 'success');
    updateStatus('status-listener', '✅ Attached', true);
    
  } else {
    log('❌ Google Sign-In button NOT found in DOM!', 'error');
    updateStatus('status-button', '❌ Not Found', false);
  }
  
  // Test click button
  if (testClickBtn) {
    testClickBtn.addEventListener('click', () => {
      clickCount++;
      document.getElementById('status-clicks').textContent = clickCount;
      log('✅ TEST BUTTON CLICKED! Click detection is working!', 'success');
      log('This proves that JavaScript and event listeners are functional', 'success');
    });
  }
  
  // Test Firebase button
  if (testFirebaseBtn) {
    testFirebaseBtn.addEventListener('click', () => {
      log('🧪 Testing Firebase status...', 'info');
      log('Firebase ready: ' + firebaseReady, firebaseReady ? 'success' : 'error');
      log('Auth exists: ' + (auth !== undefined), auth ? 'success' : 'error');
      log('Provider exists: ' + (googleProvider !== undefined), googleProvider ? 'success' : 'error');
      
      if (auth && auth.currentUser) {
        log('Current user: ' + auth.currentUser.email, 'success');
      } else {
        log('No current user', 'info');
      }
    });
  }
  
  log('✅ All event listeners set up', 'success');
});

// Global error handler
window.addEventListener('error', (e) => {
  log('❌ Global error: ' + e.message, 'error');
  log('Error at: ' + e.filename + ':' + e.lineno, 'error');
});

window.addEventListener('unhandledrejection', (e) => {
  log('❌ Unhandled promise rejection: ' + e.reason, 'error');
});

log('✅ Diagnostic script loaded successfully', 'success');