"use client";
import { useState } from "react";
import Header from "../components/Header";
export default function ContactPage() {
  const [infoEnviada, setInfoEnviada] = useState<null | {
    nombre: string;
    correo: string;
    mensaje: string;
  }>(null);

  const [campos, setCampos] = useState({
    nombre: "",
    correo: "",
    mensaje: "",
  });

  const actualizarCampo = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setCampos((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const enviarFormulario = (e: React.FormEvent) => {
    e.preventDefault();
    setInfoEnviada(campos);
  };

  return (
    <>
      <Header />

      <main className="w-full flex flex-col items-center px-6 py-10">
        <h1 className="text-4xl font-semibold text-purple-400 mb-10">
          Formulario de Contacto
        </h1>

        <div className="w-full max-w-5xl flex gap-12">
          <form
            onSubmit={enviarFormulario}
            className="flex-1 bg-[#1e1e1f] border border-gray-700 rounded-xl p-8 shadow-lg"
          >
            <h2 className="text-2xl font-bold text-gray-200 mb-6">
              Envíanos un mensaje
            </h2>

            <div className="mb-5">
              <label className="block text-gray-300 mb-1">Nombre</label>
              <input
                type="text"
                name="nombre"
                value={campos.nombre}
                onChange={actualizarCampo}
                className="w-full bg-[#2a2a2b] text-white px-3 py-2 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
            </div>

            <div className="mb-5">
              <label className="block text-gray-300 mb-1">Correo electrónico</label>
              <input
                type="email"
                name="correo"
                value={campos.correo}
                onChange={actualizarCampo}
                className="w-full bg-[#2a2a2b] text-white px-3 py-2 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-300 mb-1">Mensaje</label>
              <textarea
                name="mensaje"
                value={campos.mensaje}
                onChange={actualizarCampo}
                rows={5}
                placeholder="Escribe tu consulta aquí..."
                className="w-full bg-[#2a2a2b] text-white px-3 py-2 rounded-md border border-gray-600 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-pink-500 hover:bg-pink-700 px-5 py-2 rounded-md text-white font-semibold transition-colors"
            >
              Enviar mensaje
            </button>
          </form>

          <aside className="flex-1 bg-[#141414] border border-gray-700 rounded-xl p-8 shadow-xl">
            <h2 className="text-2xl font-bold text-gray-300 mb-4">
              Datos mandados
            </h2>

            {!infoEnviada ? (
              <p className="text-gray-400">
                Completa el formulario para ver los detalles aquí.
              </p>
            ) : (
              <div className="space-y-3 text-gray-200">
                <p>
                  <span className="font-semibold">Nombre:</span>{" "}
                  {infoEnviada.nombre}
                </p>
                <p>
                  <span className="font-semibold">Correo:</span>{" "}
                  {infoEnviada.correo}
                </p>
                <p>
                  <span className="font-semibold">Mensaje:</span>{" "}
                  {infoEnviada.mensaje}
                </p>
              </div>
            )}
          </aside>
        </div>
      </main>
    </>
  );
}
