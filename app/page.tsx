"use client";
import Image from "next/image";
import Link from "next/link";
import ImagenPrincipal from "@/public/ImagenPrincipal.avif";

import Modal from "@/components/ModalDinamico";
import { useState } from "react";

export default function Home() {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ userId: 1, title: "", body: "" });

  // Manejador para datos del formulario
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [id]: id === "userId" ? Number(value) : value,
    }));
  };

  // Manejador para el fetch
  const handleSubmit = async () => {
    const haveEmpty = Object.values(formData).some((value) => value === "" || value === null);

    if (haveEmpty) {
      alert("Formulario vacio, intente nuevamente");
      return;
    }
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        body: JSON.stringify(formData),
        headers: {
          "Content-type": "application/json",
        },
      });

      if (response.ok) {
        alert("Registro creado");
        setFormData({ userId: 1, title: "", body: "" });
      }
      setShowModal(false);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 dark:bg-black">
      <Image src={ImagenPrincipal} alt="Niño leyendo un libro" width={300} />
      <h1 className="text-5xl text-center md:text-8xl">Sistema de biblioteca Next.js</h1>
      <div className="flex flex-col md:flex-row gap-2 mt-5">
        <Link href="/inventario" className="text-xl md:text-3xl bg-red-500 px-4 py-2 rounded-lg">
          Ver inventario
        </Link>
        <button onClick={() => setShowModal(true)} className="text-xl md:text-3xl bg-red-500 px-4 py-2 rounded-lg cursor-pointer">
          Agregar libro
        </button>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <div className="text-md text-center">
          <span className="text-lg font-bold">Crear registro</span>
          <div className="flex mt-4 gap-2">
            <div className="text-left w-[30%]">
              <label htmlFor="userId" className="ml-1">
                Id de usuario
              </label>
              <select name="userId" id="userId" className="border p-2 rounded w-full max-w-sm h-10" required defaultValue={1}>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
              </select>
            </div>
            <div className="text-left">
              <label htmlFor="title" className="ml-1">
                Titulo libro
              </label>
              <input
                id="title"
                type="text"
                placeholder="title"
                value={formData.title}
                onChange={handleChange}
                className="border p-2 rounded w-full max-w-sm"
                required
              />
            </div>
            <div className="text-left">
              <label htmlFor="body" className="ml-1">
                Texto libro
              </label>
              <input
                id="body"
                type="text"
                placeholder="body"
                value={formData.body}
                onChange={handleChange}
                className="border p-2 rounded w-full max-w-sm"
                required
              />
            </div>
          </div>
          <div className="flex mt-3 gap-2 justify-center">
            <button onClick={handleSubmit} className="px-3 py-1 border rounded disabled:opacity-50">
              Enviar
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
