import Cabecalho from "./Cabecario";
import Menu from "./Menu";
import Rodape from "./Rodape";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function Pagina(props: any) {
  return (
    <div className="flex flex-col h-screen">
      <Cabecalho />

      <div className="flex flex-1">
        <Menu />
        <main className="p-8">{props.children}</main>
      </div>
      <Rodape />
    </div>
  );
}
