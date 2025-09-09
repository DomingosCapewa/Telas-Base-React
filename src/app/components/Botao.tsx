
//componente funcional
//props = propriedades do componente
//props é um objeto que guarda todas as propriedades que foram passadas para o componente
//props.label = acessar a propriedade label do objeto props

export default function Botao(props: {label: string}) {
  return <button className="bg-blue-500 text-white py-2 px-4 rounded">{props.label}</button>;
}
