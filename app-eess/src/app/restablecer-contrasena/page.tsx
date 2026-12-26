"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RestablecerContrasena() {
  const router = useRouter();

  const [contrasena, setContrasena] = useState("");
  const [repetirContrasena, setRepetirContrasena] = useState("");

  const [mostrarContrasena, setMostrarContrasena] = useState(false);
  const [mostrarRepeticion, setMostrarRepeticion] = useState(false);

  const [errorContrasena, setErrorContrasena] = useState("");
  const [errorRepeticion, setErrorRepeticion] = useState("");

  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false);

  function guardarContrasena(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    let hayErrores = false;

    setErrorContrasena("");
    setErrorRepeticion("");

    if (contrasena.length < 12 || contrasena.length > 128) {
      setErrorContrasena("Contraseña no válida");
      hayErrores = true;
    }

    if (!repetirContrasena || contrasena !== repetirContrasena) {
      setErrorRepeticion("Las contraseñas no coinciden");
      hayErrores = true;
    }

    if (hayErrores) return;

    // Simulación visual. Supabase se conectará posteriormente.
    setMostrarConfirmacion(true);
  }

  function cerrarConfirmacion() {
    setMostrarConfirmacion(false);
    setContrasena("");
    setRepetirContrasena("");
    router.push("/");
  }

  return (
    <main
      className="relative flex min-h-dvh flex-col bg-cover bg-center px-5 py-6 text-gray-900"
      style={{ backgroundImage: "url('/fondo-login.png')" }}
    >
      {/* TÍTULO */}
      <header className="flex min-h-14 items-center justify-center">
        <h1 className="text-center text-lg font-bold sm:text-xl">
          RESTABLECER CONTRASEÑA
        </h1>
      </header>

      {/* FORMULARIO */}
      <form
        noValidate
        onSubmit={guardarContrasena}
        className="mx-auto flex w-full max-w-sm flex-1 flex-col"
      >
        <div className="flex flex-1 flex-col justify-center gap-5">

          {/* NUEVA CONTRASEÑA */}
          <div>
            <label
              htmlFor="contrasena"
              className="mb-1 block text-sm font-bold"
            >
              NUEVA CONTRASEÑA
            </label>

            <p className="mb-2 text-xs text-gray-600">
              Mínimo 12 caracteres
            </p>

            <div className="relative">
              <input
                id="contrasena"
                type={mostrarContrasena ? "text" : "password"}
                autoComplete="new-password"
                value={contrasena}
                onChange={(evento) => {
                  setContrasena(evento.target.value);
                  setErrorContrasena("");
                }}
                aria-invalid={Boolean(errorContrasena)}
                className="h-10 w-full rounded-xl border-2 border-gray-800 bg-white px-4 pr-14 text-base outline-none focus:border-red-600"
              />

              <button
                type="button"
                onClick={() => setMostrarContrasena(!mostrarContrasena)}
                aria-label={
                  mostrarContrasena
                    ? "Ocultar contraseña"
                    : "Mostrar contraseña"
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-700 underline"
              >
                {mostrarContrasena ? "Ocultar" : "Ver"}
              </button>
            </div>

            <div className="min-h-6 pt-1 text-center">
              {errorContrasena && (
                <p role="alert" className="text-sm font-semibold text-red-700">
                  {errorContrasena}
                </p>
              )}
            </div>
          </div>

          {/* REPETIR CONTRASEÑA */}
          <div>
            <label
              htmlFor="repetirContrasena"
              className="mb-2 block text-sm font-bold"
            >
              REPITE NUEVA CONTRASEÑA
            </label>

            <div className="relative">
              <input
                id="repetirContrasena"
                type={mostrarRepeticion ? "text" : "password"}
                autoComplete="new-password"
                value={repetirContrasena}
                onChange={(evento) => {
                  setRepetirContrasena(evento.target.value);
                  setErrorRepeticion("");
                }}
                aria-invalid={Boolean(errorRepeticion)}
                className="h-10 w-full rounded-xl border-2 border-gray-800 bg-white px-4 pr-14 text-base outline-none focus:border-red-600"
              />

              <button
                type="button"
                onClick={() => setMostrarRepeticion(!mostrarRepeticion)}
                aria-label={
                  mostrarRepeticion
                    ? "Ocultar contraseña"
                    : "Mostrar contraseña"
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-700 underline"
              >
                {mostrarRepeticion ? "Ocultar" : "Ver"}
              </button>
            </div>

            <div className="min-h-6 pt-1 text-center">
              {errorRepeticion && (
                <p role="alert" className="text-sm font-semibold text-red-700">
                  {errorRepeticion}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* BOTÓN GUARDAR */}
        <div className="flex justify-center pb-8">
          <button
            type="submit"
            className="w-1/2 rounded-xl border-2 border-gray-800 bg-white py-2 text-base font-bold shadow-sm active:bg-gray-200"
          >
            GUARDAR
          </button>
        </div>
      </form>

      {/* CONFIRMACIÓN */}
      {mostrarConfirmacion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 px-6">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-confirmacion"
            className="w-full max-w-sm rounded-3xl border-2 border-gray-800 bg-white px-6 py-10 text-center shadow-xl"
          >
            <h2
              id="titulo-confirmacion"
              className="text-lg font-bold leading-relaxed"
            >
              Tu contraseña se ha cambiado correctamente
            </h2>

            <button
              type="button"
              onClick={cerrarConfirmacion}
              className="mt-8 font-bold underline"
            >
              CERRAR
            </button>
          </section>
        </div>
      )}
    </main>
  );
}