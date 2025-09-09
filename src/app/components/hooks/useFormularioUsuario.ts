import { useState } from "react";

export default function useFormularioUsuario() {
  const [nome, alterarNome] = useState('')
  const [email, alterarEmail] = useState('')
  const [senha, alterarSenha] = useState('')

  function salvar(){
    console.log('Nome:', nome)
    console.log('E-mail:', email)
    console.log('Senha:', senha)
  }
  function limparCampos(){
    alterarNome('')
    alterarEmail('')
    alterarSenha('')
  }
  
  return {
    nome,
    email,
    senha,
    alterarNome,
    alterarEmail,
    alterarSenha,
    salvar,
    limparCampos
  }
}
