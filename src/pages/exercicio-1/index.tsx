import { useState } from "react";

type Props = {
  title: string;
};

export default function Card({ title }: Props) {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      onClick={() => setDarkMode(!darkMode)}
      className={`min-h-screen gap-6 p-6 flex flex-col justify-center items-center ${
        darkMode ? "bg-pink-500 text-black" : "bg-black text-black"
      }`}
    >
      <div className="border border-gray-300 p-6 rounded-lg bg-gray-100 h-[5] w-50 flex flex-col items-center justify-center">
        <h3>{title}</h3>
        <h1 className="text-gray-800">Clique aqui</h1>
      </div>
    </div>
  );
}