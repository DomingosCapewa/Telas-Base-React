import { Icon123, IconBrandReact } from "@tabler/icons-react";

export default function Cabecalho() {
  return (
    <header className="bg-zinc-700 text-white px-6 py-3 flex justify-between items-center">
      <span className="text-lg font-bold">
        <div className="flex items-center gap-2">
          <IconBrandReact size={32} stroke={1} className="text-blue-500" />
          <span className="font-black">React Essencial</span>
        </div>
      </span>
      <div className="flex justify-center items-center bg-purple-500 w-12 h-12 rounded-2xl">
        US
      </div>
    </header>
  );
}
