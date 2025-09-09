'use client'

import useFormularioUsuario from "./hooks/useFormularioUsuario"

export default function Formulario() {
const { nome, email, senha, alterarNome, alterarEmail, alterarSenha, salvar, limparCampos } = useFormularioUsuario()


  return(
    <div className="flex flex-col gap-3">
      <input type="text" placeholder="Digite algo..." className="border p-2 rounded w-full mb-4 outline-none focus:ring-2 focus:ring-blue-500 " size={80} value={nome} onChange={(e) => alterarNome(e.target.value)} />
      <input type="email" placeholder="Digite o seu e-mail" className="border p-2 rounded w-full mb-4 outline-none focus:ring-2 focus:ring-blue-500 " size={80} value={email} onChange={(e) => alterarEmail(e.target.value)} />
      <input type="password" placeholder="Digite a sua senha" className="border p-2 rounded w-full mb-4 outline-none focus:ring-2 focus:ring-blue-500 " size={80} value={senha} onChange={(e) => alterarSenha(e.target.value)} />
      <div className="flex gap-3">
        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition" onClick={limparCampos}>Limpar</button>
        <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition" onClick={() => alert(`Nome: ${nome}\nE-mail: ${email}\nSenha: ${senha}`)}>Enviar</button>
      </div>
      
    <div className="flex gap-5">
      <h2 className="text-2xl font-bold mt-4">Nome: {nome}</h2>
      <h2 className="text-2xl font-bold mt-4">E-mail: {email}</h2>
      <h2 className="text-2xl font-bold mt-4">Senha: {senha}</h2> 
    </div>
    </div>
  )
}