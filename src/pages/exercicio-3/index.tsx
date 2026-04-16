import { useState } from "react";

type Props = {
  title: string;
};

export default function Card({ title }: Props) {
  const [nome, setNome] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  function validarLogin() {
    if (nome === "" || senha === "") {
      setErro("Preencha todos os campos.");
      return;
    }

    if (senha.length < 6) {
      setErro("A senha deve ter pelo menos 6 caracteres.");
      return;
    }

    setErro("");
    alert("Login realizado com sucesso!");
  }

  return (
    <div className="min-h-screen gap-6 p-6 flex flex-col items-center justify-center border">
      <div className="border border-gray-300 p-6 rounded-lg bg-gray-100 h-[500px] w-[400px] flex flex-col items-center font-[Verdana]">

        <p className="text-gray-800 text-2xl font-bold mb-8">
          Faça o seu login
        </p>

        <div className="w-full">
          <label className="block text-gray-700 font-bold">
            Nome:
          </label>
          <input
            className="border text-black p-2 rounded-lg w-full mb-4"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

          <label className="block text-gray-700 font-bold">
            Senha:
          </label>
          <input
            className="border text-black p-2 rounded-lg w-full mb-4"
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />

          {erro && (
            <p className="text-red-500 mb-4">
              {erro}
            </p>
          )}

          <button
            onClick={validarLogin}
            className="bg-pink-400 hover:bg-pink-700 text-white font-bold py-2 px-4 rounded-lg w-full"
          >
            Entrar
          </button>
        </div>

      </div>
    </div>
  );
}