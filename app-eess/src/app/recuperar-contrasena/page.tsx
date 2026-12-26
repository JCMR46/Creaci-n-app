"use client";

import { useState } from "react";
import Link from "next/link";

export default function RecuperarContrasena() {
  const [correo, setCorreo] = useState("");
  const [error, setError] = useState("");
  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false);

  function enviarSolicitud(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    const correoLimpio = correo.trim();
    const formatoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correoLimpio);

    if (!formatoValido) {
      setError("Correo no válido");
      return;
    }

    setError("");
    setMostrarConfirmacion(true);
  }

  function cerrarConfirmacion() {
    setMostrarConfirmacion(false);
    setCorreo("");
    setError("");
  }

  return (
    <main
      className="relative flex min-h-dvh flex-col bg-cover bg-center px-5 py-6 text-gray-900"
      style={{ backgroundImage: "url('/fondo-login.png')" }}
    >
      {/* CABECERA */}
      <header className="relative flex min-h-14 items-center justify-center">
        <Link
          href="/"
          aria-label="Volver al inicio de sesión"
          className="absolute left-0 flex h-11 w-11 items-center justify-center rounded-full border-2 border-gray-800 bg-white text-2xl shadow-sm"
        >
          ←
        </Link>

        <h1 className="px-12 text-center text-lg font-bold sm:text-xl">
          OLVIDÉ MI CONTRASEÑA
        </h1>
      </header>

      {/* FORMULARIO */}
      <form
        noValidate
        onSubmit={enviarSolicitud}
        className="mx-auto flex w-full max-w-sm flex-1 flex-col"
      >
        <div className="flex flex-1 flex-col justify-center">
          <label
            htmlFor="correo"
            className="mb-2 block text-sm font-bold"
          >
            CORREO ELECTRÓNICO
          </label>

          <input
            id="correo"
            type="email"
            autoComplete="email"
            value={correo}
            onChange={(evento) => {
              setCorreo(evento.target.value);
              setError("");
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "error-correo" : undefined}
            className="h-10 w-full rounded-xl border-2 border-gray-800 bg-white px-4 text-base outline-none focus:border-red-600"
          />

          {/* ESPACIO RESERVADO PARA ERROR */}
          <div className="min-h-7 pt-1 text-center">
            {error && (
              <p
                id="error-correo"
                role="alert"
                className="text-sm font-semibold text-red-700"
              >
                {error}
              </p>
            )}
          </div>
        </div>

        {/* BOTÓN INFERIOR */}
        <div className="flex justify-center pb-8">
          <button
            type="submit"
            className="w-1/2 rounded-xl border-2 border-gray-800 bg-white py-2 text-base font-bold shadow-sm active:bg-gray-200"
          >
            ENVIAR
          </button>
        </div>
      </form>

      {/* VENTANA DE CONFIRMACIÓN */}
      {mostrarConfirmacion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 px-6">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-confirmacion"
            className="w-full max-w-sm rounded-xl border-2 border-gray-800 bg-white px-6 py-8 text-center shadow-xl"
          >
            <h2
              id="titulo-confirmacion"
              className="text-lg font-bold leading-relaxed"
            >
              Se ha enviado un email a tu correo para restablecer la contraseña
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