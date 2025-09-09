'use client';

import MenuItem from "./MenuItem";
import { IconForms, IconHome2, IconNumber1, IconNumbers } from "@tabler/icons-react";

export default function Menu() {
  return (
    <aside className="bg-zinc-800 w-72  p-6">
      <nav className="flex flex-col gap-2  text-white">
        <MenuItem texto="Início" href="/" icone={<IconHome2 />}/>
        <MenuItem texto="Botões" href="/primeiro" icone={<IconNumber1 />} />
        <MenuItem texto="Contador" href="/contador" icone={<IconNumbers />}/>
        <MenuItem texto="Formulario" href="/formulario" icone={<IconForms/>} />

      </nav>
    </aside>
  );
}
