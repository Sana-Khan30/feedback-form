import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import {
  getDatabase,
  ref,
  push,
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";

// 🔥 Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyChmpE3HhV2CvIpgx62cuqvE7Qr2XILVvE",
  authDomain: "real-time-data-app-5fc18.firebaseapp.com",
  databaseURL: "https://real-time-data-app-5fc18-default-rtdb.firebaseio.com",
  projectId: "real-time-data-app-5fc18",
  storageBucket: "real-time-data-app-5fc18.firebasestorage.app",
  messagingSenderId: "369622502085",
  appId: "1:369622502085:web:8b2cd5f7dc23acb2983eac",
  measurementId: "G-LVSECDZ1JK",
};

// 🔧 Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// 🌟 Form Handling
const form = document.getElementById("feedbackForm");
const showBtn = document.getElementById("showBtn");
const output = document.getElementById("output");
let formData = {};

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Collect form data
  formData = {
    name: document.getElementById("name").value.trim(),
    Fname: document.getElementById("Fname").value.trim(),
    gender:
      document.querySelector('input[name="gender"]:checked')?.value ||
      "Not specified",
    date: document.getElementById("date").value,
    email: document.getElementById("email").value.trim(),
    rating: document.getElementById("rating").value,
    message: document.getElementById("message").value.trim(),
  };

  // ✅ Push data to Firebase
  push(ref(db, "Feedback"), formData)
    .then(() => {
      alert("✅ Thanks for your feedback!");
      form.reset();
    })
    .catch((err) => {
      alert("❌ Error Submitting Feedback: " + err.message);
    });
});

// 🟡 Show submitted data on screen
showBtn.addEventListener("click", () => {
  if (!formData.name) {
    alert("⚠️ Please submit feedback first!");
    return;
  }

  output.classList.remove("hidden");
  output.innerHTML = `
    <h3>🧾 Submitted Feedback</h3>
    <p><strong>Name:</strong> ${formData.name}</p>
    <p><strong>Father Name:</strong> ${formData.Fname}</p>
    <p><strong>Gender:</strong> ${formData.gender}</p>
    <p><strong>Date-Time:</strong> ${formData.date}</p>
    <p><strong>Email:</strong> ${formData.email}</p>
    <p><strong>Rating:</strong> ${formData.rating}</p>
    <p><strong>Feedback:</strong> ${formData.message}</p>
  `;
});
