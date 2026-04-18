import type { Metadata } from "next";
import Inventario from "./page";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Inventario biblioteca",
  description: "Prueba Técnica Frontend ORUS SYSTEM",
};

const inventarioLayout = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <Inventario />
    </div>
  );
};

export default inventarioLayout;
