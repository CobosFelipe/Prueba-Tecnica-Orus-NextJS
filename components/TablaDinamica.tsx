"use client";

// Importación de dependencias
import { useMemo, useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import Link from "next/link";

// Importación de utilidades
import { truncateText } from "@/utils/textUtils";

export interface Column<T> {
  key: keyof T;
  header: string;
  truncate?: boolean;
  sortable?: boolean;
}

export interface DynamicTableProps<T> {
  data: T[];
  columns: Column<T>[];
  rowsPerPage?: number;
  currentPage?: number;
  enableFilter?: boolean;
  enablePagination?: boolean;
}

const TablaDinamica = <T extends { id: string | number }>({
  data,
  columns,
  rowsPerPage: initialRowsPerPage = 10,
  currentPage: initialPage = 1,
  enableFilter,
  enablePagination,
}: DynamicTableProps<T>) => {
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [rowsPerPage, setRowsPerPage] = useState(initialRowsPerPage);
  const [filter, setFilter] = useState("");

  const debounced = useDebouncedCallback((value) => {
    setFilter(value);
  }, 300);

  const [sortConfig, setSortConfig] = useState<{
    key: keyof T;
    direction: "asc" | "desc";
  } | null>(null);

  /**
   * La función retorna la data que se pasa desde el elemento padre.
   * Contiene una condición que filtra la data si el campo o valor de la etiqueta input cambia
   *
   * @param {Array} data - El array de datos a filtrar.
   * @param {string|undefined} filter - El filtro a aplicar en los nombres de las etiquetas.
   * @returns {[Object]} Un nuevo array con los elementos que cumplen la condición de búsqueda.
   */
  const filteredData = useMemo(() => {
    // Devuelve toda la data cuando no se tiene nada en el filtro o el filtro está desactivado
    if (!enableFilter || !filter) return data;

    /**
     * data.filter() este metodo crea un nuevo array con los elementos que cumplan con la condicion.
     * Object.values() este metodo extrae los valores de los objetos obviando las claves
     * Object.some() este metodo verifica si al menos un elemento cumple con la condición
     * String(v).includes() este metodo determina si el arreglo contiene el valor especifico que está en el input del filtro
     * (ambos comparadores tienen el metodo toLowerCase para hacer la busqueda insensible a las mayusculas)
     */

    return data.filter((item) => Object.values(item).some((value) => String(value).toLowerCase().includes(filter.toLowerCase())));
  }, [data, enableFilter, filter]);

  /**
   * Este manejador permite hacer un toggle de la dirección de ordenamiento
   * 
   * @param key - El identificador de la columna
   * @returns El indicador de la dirección
   */
  const handleSort = (key: keyof T) => {
    setSortConfig((prev) => {
      if (prev?.key === key) {
        return {
          key,
          direction: prev.direction === "asc" ? "desc" : "asc",
        };
      }
      return { key, direction: "asc" };
    });
  };

  /**
   * Función que ordena la data de manera ascendente o desendente haciendo uso del manejador
   * 
   * @param {[Object]} sortConfig - información util sobre la configuración del ordenamiento
   * @param {[ListItem[]]} filteredData - Data filtrada por el input de filtro, si es que lo hay o está habilitado
   * @returns Puede devolver filteredData sin modificar, también los valores ordenados según la config ó 0
   */
  const sortedData = useMemo(() => {
    if (!sortConfig) return filteredData;

    const { key, direction } = sortConfig;

    return [...filteredData].sort((a, b) => {
      const aValue = a[key];
      const bValue = b[key];

      // Manejo de strings
      if (typeof aValue === "string" && typeof bValue === "string") {
        return direction === "asc" ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
      }

      // Manejo de números
      if (typeof aValue === "number" && typeof bValue === "number") {
        return direction === "asc" ? aValue - bValue : bValue - aValue;
      }

      return 0;
    });
  }, [filteredData, sortConfig]);

  /**
   * Esta constante almacena el valor total de páginas usando la formula:
   * Total elementos / elementos por página
   *
   * @param {[ListItem[]]} filteredData - El array con datos filtrados
   * @param {[ListItem[]]} rowsPerPage - El número de filas por página
   * @returns {[Number]} Un número que indica la cantidad total de páginas
   */
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);

  /**
   * La función retorna el arreglo devuelto por la función filteredData() según el
   * número de página y la cantidad de filas por página
   *
   * @param {ListItem[]} filteredData - El array de datos a filtrar y paginar.
   * @param {number} currentPage - El número de página que se desea mostrar.
   * @param {number} rowsPerPage - La cantidad de filas por página.
   * @returns {[ListItem]} Un nuevo array con los datos paginados.
   */
  const paginatedData = useMemo(() => {
    // Devuelve toda la data previamente filtrada cuando no se tiene habilitada la páginación
    if (!enablePagination) return filteredData;

    // Definimos que data se debe usar para la páginación
    const dataToUse = sortConfig ? sortedData : filteredData;

    const start = (currentPage - 1) * rowsPerPage;
    return dataToUse.slice(start, start + rowsPerPage);
  }, [currentPage, enablePagination, filteredData, rowsPerPage, sortedData, sortConfig]);

  return (
    <div className="p-5 space-y-4 mt-6">
      {/* Sección para el filtro */}
      {enableFilter && (
        <input
          type="text"
          placeholder="Filtrar..."
          className="border p-2 rounded w-full max-w-sm"
          value={filter}
          onChange={(e) => {
            debounced(e.target.value);
            setCurrentPage(1);
          }}
        />
      )}

      {/* Sección de la tabla */}
      <table className="table-auto w-full border">
        <thead>
          <tr className="bg-red-500 text-white text-left">
            {columns.map((col) => (
              <th key={String(col.key)} className="p-3 border cursor-pointer" onClick={() => col.sortable && handleSort(col.key)}>
                {col.header}
                {sortConfig?.key === col.key && <span>{sortConfig.direction === "asc" ? " ^" : " ˇ"}</span>}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {paginatedData.length > 0 ? (
            paginatedData.map((item) => (
              <tr key={item.id} className="border-t" onClick={()=> {}}>
                {columns.map((col) => (
                  <td key={String(col.key)} className="p-2 border max-w-xl">
                    {col.truncate ? (
                      <div className="cursor-pointer" title={String(item[col.key])}>
                        <Link href={`/libro/${item.id}`}>
                          {truncateText(String(item[col.key]), 50)}
                        </Link>
                      </div>
                    ) : (
                      (item[col.key] as React.ReactNode)
                    )}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="text-center p-4">
                No hay datos
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Sección de la paginación y seleccion de filas*/}
      {enablePagination && (
        <div className="flex flex-col md:flex-row md:justify-between justify-center items-center px-2">
          {/* Sección de la paginación */}
          <div className="flex items-center gap-4">
            <button
              className="px-3 py-1 border rounded disabled:opacity-50"
              onClick={() => setCurrentPage((p) => p - 1)}
              disabled={currentPage === 1}
            >
              Anterior
            </button>

            <span>
              Página {currentPage} de {totalPages || 1}
            </span>

            <button
              className="px-3 py-1 border rounded disabled:opacity-50"
              onClick={() => setCurrentPage((p) => p + 1)}
              disabled={currentPage === totalPages}
            >
              Siguiente
            </button>
          </div>
          {/* Selector de filas por página */}
          <div className="mt-3">
            <label className="mr-2">Filas por página:</label>
            <select
              className="border p-1 rounded"
              value={rowsPerPage}
              onChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </div>
        </div>
      )}

      {/* Seccion de información de la cantidad de registros mostrados */}
      <div className="text-sm text-gray-500">
        Mostrando {paginatedData.length} de {filteredData.length} registros
      </div>
    </div>
  );
};

export default TablaDinamica;
