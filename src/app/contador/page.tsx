import Contador from "../components/Contador";

export default function PaginaContador() {
  return (
    <div>
      <Contador  valorInicial={19}/>
      <Contador  valorInicial={2}/>
      <Contador  valorInicial={33}/>
      <Contador  valorInicial={-400}/>
    </div>
  );
}
