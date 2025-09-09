"use client";

import { useState } from "react";
import Pagina from "./template/Pagina";

interface ContadorProps {
  valorInicial?: number;
}

export default function Contador(props: ContadorProps) {
  const [numero, alterarNumero] = useState(props.valorInicial ?? 0);

  function incrementar() {
    alterarNumero(numero + 1);
    console.log(numero);
  }

  function decrementar() {
    alterarNumero(numero - 1);
    console.log(numero);
  }

  return (
    <Pagina>
      <div className="flex gap-2">
        <span>Contador: {numero}</span>
        <button className="bg-red-500 p-2" onClick={incrementar}>
          Incrementar
        </button>
        {/* <p>Contador: {numero}</p> */}
        <button className="bg-blue-500 p-2" onClick={decrementar}>
          Decrementar
        </button>
        {/* <p>Contador: {numero}</p> */}
      </div>
    </Pagina>
  );
}
