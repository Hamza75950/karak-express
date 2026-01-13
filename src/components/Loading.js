import Image from "next/image";
import React from "react";

function Loading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white">
      <Image
        src="/logo.png"
        alt="Karak Express"
        width={160}
        height={160}
        className="animate-blink"
        priority
      />
    </div>
  );
}

export default Loading;
