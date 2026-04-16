import { useState } from "react";

type Props = {
  title: string;
};

export default function Card({ title }: Props) {
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");

  const [cep, setCep] = useState("");
  const [rua, setRua] = useState("");
  const [numero, setNumero] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState("");

  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");

  const [erro, setErro] = useState("");

  async function buscarCep(valorCep: string) {
    setCep(valorCep);

    if (valorCep.length === 8) {
      try {
        const resposta = await fetch(
          `https://viacep.com.br/ws/${valorCep}/json/`
        );

        const dados = await resposta.json();

        if (!dados.erro) {
          setRua(dados.logradouro);
          setBairro(dados.bairro);
          setCidade(dados.localidade);
          setEstado(dados.uf);
        }
      } catch {
        setErro("Erro ao buscar CEP.");
      }
    }
  }

  function validarCadastro() {
    if (
      nome === "" ||
      cpf === "" ||
      email === "" ||
      telefone === "" ||
      cep === "" ||
      rua === "" ||
      numero === "" ||
      bairro === "" ||
      cidade === "" ||
      estado === "" ||
      senha === "" ||
      confirmarSenha === ""
    ) {
      setErro("Preencha todos os campos.");
      return;
    }

    if (senha.length < 6) {
      setErro("Senha deve ter pelo menos 6 caracteres.");
      return;
    }

    if (senha !== confirmarSenha) {
      setErro("As senhas não coincidem.");
      return;
    }

    setErro("");
    alert("Cadastro realizado com sucesso!");
  }

  return (
    <div className="min-h-screen bg-pink-200 flex justify-center items-center p-10">
      <div className="bg-pink-500 w-[1000px] rounded-xl shadow-xl p-10">

        <h1 className="text-3xl font-bold text-center mb-8">
          Cadastro Completo
        </h1>

        <div className="space-y-4">

          <input
            className="border p-3 rounded-lg w-full text-white"
            placeholder="Nome Completo"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

          <div className="flex gap-4">
            <input
              className="border p-3 rounded-lg w-[30%] text-white"
              placeholder="CPF"
              value={cpf}
              onChange={(e) => setCpf(e.target.value)}
            />

            <input
              className="border p-3 rounded-lg w-[70%] text-white"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <input
            className="border p-3 rounded-lg w-full text-white"
            placeholder="Telefone"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
          />

          <div className="flex gap-4">
            <input
              className="border p-3 rounded-lg w-[25%] text-white"
              placeholder="CEP"
              value={cep}
              onChange={(e) => buscarCep(e.target.value)}
            />

            <input
              className="border p-3 rounded-lg w-[75%] text-white"
              placeholder="Rua"
              value={rua}
              readOnly
            />
          </div>

          <div className="flex gap-4">
            <input
              className="border p-3 rounded-lg w-[20%] text-white"
              placeholder="Número"
              value={numero}
              onChange={(e) => setNumero(e.target.value)}
            />

            <input
              className="border p-3 rounded-lg w-[80%] text-white"
              placeholder="Bairro"
              value={bairro}
              readOnly
            />
          </div>

          <div className="flex gap-4">
            <input
              className="border p-3 rounded-lg w-[70%] text-white"
              placeholder="Cidade"
              value={cidade}
              readOnly
            />

            <input
              className="border p-3 rounded-lg w-[30%] text-white"
              placeholder="Estado"
              value={estado}
              readOnly
            />
          </div>

          <div className="flex gap-4">
            <input
              className="border p-3 rounded-lg w-1/2 text-white"
              type="password"
              placeholder="Senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />

            <input
              className="border p-3 rounded-lg w-1/2 text-white"
              type="password"
              placeholder="Confirmar Senha"
              value={confirmarSenha}
              onChange={(e) => setConfirmarSenha(e.target.value)}
            />
          </div>

          {erro && (
            <p className="text-red-500 font-bold">
              {erro}
            </p>
          )}

          <button
            onClick={validarCadastro}
            className="bg-pink-300 hover:bg-pink-400 text-white font-bold py-3 rounded-lg w-full"
          >
            Cadastrar
          </button>

        </div>
      </div>
    </div>
  );
}