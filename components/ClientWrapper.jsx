"use client";
import { useState } from "react";
import IntroAnimation from "@/components/IntroAnimation";

export default function ClientWrapper({ children }) {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <>
      {!introComplete && <IntroAnimation onComplete={() => setIntroComplete(true)} />}
      <div className={`transition-opacity duration-1000 ${introComplete ? 'opacity-100' : 'opacity-0'}`}>
        {children}
      </div>
    </>
  );
}
