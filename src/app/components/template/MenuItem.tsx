'use client';
import Link from "next/link";

interface MenuItemProps {
  texto: string;
  href: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icone?: any;
}

export default function MenuItem(props: MenuItemProps) {
  return (
    <div className="flex items-center gap-2 hover:bg-zinc-700 p-2">
      {props.icone}
      <Link href={props.href}>{props.texto}</Link>
    </div>
  );
}

