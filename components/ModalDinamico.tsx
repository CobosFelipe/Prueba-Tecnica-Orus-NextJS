'use client'

export interface modalConfig {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
}

const Modal = ({ isOpen, onClose, children }: modalConfig) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-950/95">
      <div className="bg-black p-4 rounded-md border-2 border-white max-w-2xl w-full relative">
        
        {/* Botón cerrar opcional */}
        <button
          className="absolute top-2 right-2 px-2 py-1 border rounded"
          onClick={onClose}
        >
          ✕
        </button>

        {/* Contenido dinámico */}
        {children}
      </div>
    </div>
  )
}

export default Modal