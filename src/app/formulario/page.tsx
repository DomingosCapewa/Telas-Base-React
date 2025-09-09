import Formulario from "../components/formulario";
import Pagina from "../components/template/Pagina"

export default function PaginaFormulario() {
  return (
    <Pagina>
      <div>
        <h1 className="text-2xl font-bold">Página de Formulário</h1>
        <Formulario />
      </div>
    </Pagina>
  );
}