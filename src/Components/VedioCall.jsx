import React, { useEffect, useRef } from "react";
import { Video, ShieldCheck } from "lucide-react";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";

const VideoCall = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const appID = 647458986; // 🔹 Your Zego AppID
    const serverSecret = "ff3607ae24bbe1a635da0f16a28e0bec"; // 🔹 Your Zego ServerSecret

    const userID = "user_" + Date.now();
    const userName = "User_" + Math.floor(Math.random() * 1000);
    const roomID = "room1";

    // Generate a token
    const token = ZegoUIKitPrebuilt.generateKitTokenForTest(
      appID,
      serverSecret,
      roomID,
      userID,
      userName
    );

    // Create instance
    const zp = ZegoUIKitPrebuilt.create(token);

    // Join the room
    zp.joinRoom({
      container: containerRef.current,
      sharedLinks: [
        {
          name: "Copy Link",
          url: `${window.location.origin}/room/${roomID}`,
        },
      ],
      scenario: {
        mode: ZegoUIKitPrebuilt.VideoConference, // Or OneONoneCall
      },
    });
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto mb-6 flex max-w-6xl flex-col gap-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
            <Video size={16} />
            Live video consultation
          </div>
          <h1 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">Connect with your advisor instantly</h1>
          <p className="mt-3 max-w-2xl text-lg text-slate-600">
            Start a secure video call for visa guidance, document review, and real-time support.
          </p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
          <div className="flex items-center gap-2 font-semibold text-slate-900">
            <ShieldCheck size={18} className="text-emerald-600" />
            Secure and private meetings
          </div>
          <p className="mt-2 max-w-sm">Your consultation is protected and ready to begin as soon as the room opens.</p>
        </div>
      </div>
      <div ref={containerRef} className="mx-auto h-[75vh] max-w-6xl overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl" />
    </div>
  );
};

export default VideoCall;
