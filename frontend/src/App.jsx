import React, { useState, useEffect } from "react";
import io from "socket.io-client";
import NavBar from "./components/NavBar";
import alertSound from "/src/assets/audio.m4a"; // Import your audio file

// Backend WebSocket URL
const SOCKET_URL = "http://localhost:5000";

const App = () => {
  const [alert, setAlert] = useState("STATUS: LP Gas level is safe..!"); // State to store the alert message
  const [isDanger, setIsDanger] = useState(false); // State to handle danger styling
  const [audioEnabled, setAudioEnabled] = useState(false); // State to track if audio is enabled
  const [audio] = useState(new Audio(alertSound)); // Create an Audio object

  const enableAudio = () => {
    if (!audioEnabled) setAudioEnabled(true); // Enable audio playback
  };

  useEffect(() => {
    // Connect to the WebSocket server
    const socket = io(SOCKET_URL);

    // Listen for the "alert" event
    socket.on("alert", (data) => {
      console.log("Received alert:", data);
      setAlert(data);
      setIsDanger(data.toLowerCase().includes("dangerous")); // Highlight if alert is dangerous
    });

    // Clean up on component unmount
    return () => {
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    // Handle audio playback based on the alert state
    if (audioEnabled) {
      if (alert === "STATUS: LP Gas level is safe..!") {
        audio.pause(); // Stop playback
        audio.currentTime = 0; // Reset playback position
      } else if (isDanger) {
        audio.pause(); // Stop any ongoing playback
        audio.currentTime = 0; // Reset playback position
        audio.play().catch((error) => console.error("Error playing audio:", error));
      }
    }
  }, [alert, isDanger, audioEnabled, audio]); // Dependency array includes `alert`, `isDanger`, and `audioEnabled`

  return (
    <div
      className="min-h-screen bg-gray-100 bg-center bg-cover dark:bg-gray-900"
      style={{
        backgroundImage: `url('/src/assets/hero.jpg')`,
      }}
    >
      <NavBar />
      <div className="px-6 py-10 mx-auto mt-16 overflow-hidden border-black max-w-7xl sm:px-12 bg-white/40 rounded-2xl backdrop-blur">'
      <div className="mx-auto border shadow-lg max-w-7xl bg-slate-200 rounded-2xl border-slate-300 ">
        <div className="text-center ">
          <h1 className="py-5 text-4xl font-extrabold text-gray-900 md:text-5xl dark:text-gray-100">
            University Laboratory LP Gas Detection System
          </h1>
          <p className="mt-4 text-lg text-gray-600 md:text-xl dark:text-gray-300">
            Monitoring gas levels to ensure safety and prevent hazards
          </p>
        </div>
        <div className="items-center justify-center ">
          <div className="flex justify-center mt-5">
          {!audioEnabled && (
            <button
              onClick={enableAudio}
              className="px-4 py-2 font-bold text-white bg-blue-500 rounded hover:bg-blue-600"
            >
              Enable Audio Alerts
            </button>
          )}</div>
          <div className="w-full p-10 mt-6 bg-white border shadow-xl dark:bg-gray-800 rounded-2xl border-slate-300 ">
            <h2 className="mb-6 text-2xl font-bold text-gray-800 dark:text-gray-100">
              Gas Detector Alerts
            </h2>
            {alert ? (
              <p
                className={`text-3xl text-center font-semibold p-8 rounded-lg transition-all duration-300 ${
                  isDanger
                    ? "bg-red-500 text-white shadow-md"
                    : "bg-green-500 text-white shadow-md"
                }`}
              >
                {alert}
              </p>
            ) : (
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Waiting for alerts...
              </p>
            )}
          </div>
        </div>
      </div></div>
    </div>
  );
};

export default App;
