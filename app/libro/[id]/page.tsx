//Importación de dependencias
import Link from "next/link";
// Importación de interfaces
import { Books } from "@/app/inventario/page";

type Props = {
  params: {
    id: string;
  };
};

async function fetchLibro(id: string): Promise<Books> {
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    cache: "force-cache",
  });

  if (!response.ok) {
    throw new Error("Error al obtener datos del libro");
  }

  return response.json();
}

export default async function DetalleLibro({ params }: Props) {
  const { id } = await params;

  const libro = await fetchLibro(id);

  return (
    <div className="relative max-w-2xl border rounded-lg p-3 text-center">
      <Link href="/inventario" className="absolute top-2 right-2 px-2 py-1 border rounded cursor-pointer">
        ✕
      </Link>
      <div className="text-xl font-bold my-3">
        {libro.id}. {libro.title}
      </div>
      <div className="mt-6">{libro.body}</div>
    </div>
  );
}
