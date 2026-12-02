"use client";
import { useState } from "react";
import IntroAnimation from "@/components/IntroAnimation";

export default function ClientWrapper({ children }) {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <>
      {!introComplete && <IntroAnimation onComplete={() => setIntroComplete(true)} />}
      <div>{children}</div>
    </>
  );
}
