import { useState } from "react";

export default function Contador() {
  const [contador, setContador] = useState(0);

  function aumentar() {
    setContador(contador + 1);
  }

  function diminuir() {
    setContador(contador - 1);
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 p-6 border">

      <h1>Contador: {contador}</h1>
      <div className="border border-gray-300 p-6 rounded-lg bg-pink-100  h-5 flex flex-col items-center justify-center">
      <button onClick={aumentar} className="text-black">Aumentar</button>
      </div>
      <div className="border border-gray-300 p-6 rounded-lg bg-pink-100 h-5 flex flex-col items-center justify-center">
      <button onClick={diminuir} className="text-black">Diminuir</button>
      </div>
    </div>
  );
}