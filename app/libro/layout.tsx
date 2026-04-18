export default function LibroLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold mb-4">Detalle del libro</h1>

      {children}
    </div>
  );
}
