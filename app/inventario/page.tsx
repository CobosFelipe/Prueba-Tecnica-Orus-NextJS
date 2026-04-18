//Importación de dependencias
import Link from "next/link";

// Importación de componentes
import TablaDinamica from "@/components/TablaDinamica";

// Importación de interfaces
import { Column } from "@/components/TablaDinamica";

export interface Books {
  userId: number;
  id: number;
  title: string;
  body: string;
}

async function fetchLibros(): Promise<Books[]> {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts/", {
    cache: "force-cache",
  });

  return response.json();
}

export default async function Inventario() {
  const books = await fetchLibros();

  const columns: Column<Books>[] = [
    { key: "id", header: "ID", sortable: true },
    { key: "title", header: "Title", sortable: true },
    { key: "body", header: "Body", truncate: true },
  ];

  return (
    <div>
      <Link href="/" className="absolute top-2 right-2 md:top-5 md:right-5 px-2 py-1 border rounded cursor-pointer">
        ✕
      </Link>
      <h1 className="text-2xl text-center uppercase">Inventario</h1>
      <TablaDinamica data={books} columns={columns} rowsPerPage={10} currentPage={1} enableFilter={true} enablePagination={true} />
    </div>
  );
}
