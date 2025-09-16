import { useState, useEffect } from "react";

const words = ["Halo", "Selamat Datang", "Mantap Jiwa 🚀"];

export default function RotatingText() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <h1 className="text-3xl font-bold text-blue-600 transition-all duration-500">
      {words[index]}
    </h1>
  );
}
