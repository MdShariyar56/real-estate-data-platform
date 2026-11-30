"use client";
import { useState } from "react";
import Image from "next/image";

// Shows the image from /public. If the file is missing, shows the fallback instead of a broken icon.
export default function SmartImage({ src, alt, fallback = null, className = "", ...rest }) {
  const [failed, setFailed] = useState(false);
  if (failed) return fallback;
  return <Image src={src} alt={alt} onError={() => setFailed(true)} className={className} {...rest} />;
}
