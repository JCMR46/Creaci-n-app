"use client";

import { useState } from "react";

import Image from "next/image";

export default function Home() {

  const [correo, setCorreo] = useState("");

  const [contrasena, setContrasena] = useState("");

  const [mensaje, setMensaje] = useState("");

  function iniciarSesion(evento: React.FormEvent<HTMLFormElement>) {

    evento.preventDefault();

    if (!correo.trim() || !contrasena) {

      setMensaje("Correo o contraseña no válidos");

      return;

    }

    // La autenticación real se conectará posteriormente con Supabase.

    setMensaje("El inicio de sesión todavía no está disponible.");

  }

  return (

    <main

      className="flex min-h-dvh items-center justify-center bg-cover bg-center px-5 py-4"

      style={{ backgroundImage: "url('/fondo-login.png')" }}

    >

      <section className="relative -translate-y-6 w-full max-w-sm text-center">

        {/* LOGOTIPO */}

        <div className="-mb-7 flex justify-center">

          <Image

            src="/logo-eess.png"

            alt="Logotipo APP EESS"

            width={146}

            height={145}

            priority

            className="h-auto w-36 sm:w-40"

          />

        </div>

        {/* TITULO */}

        <h1 className="mb-8 text-2xl font-bold tracking-wide text-gray-900">

          APP EESS

        </h1>

        {/* FORMULARIO */}

        <form onSubmit={iniciarSesion} className="space-y-4">

          {/* CORREO */}

          <div className="text-left">

            <label

              htmlFor="correo"

              className="mb-2 block text-sm font-bold text-gray-900"

            >

              CORREO ELECTRÓNICO

            </label>

            <input

              id="correo"

              type="email"

              autoComplete="email"

              value={correo}

              onChange={(e) => {

                setCorreo(e.target.value);

                setMensaje("");

              }}

              className="h-10 w-full rounded-xl border-2 border-gray-800 bg-white px-4 text-base text-gray-900 outline-none focus:border-red-600"

            />

          </div>

          {/* CONTRASEÑA */}

          <div className="text-left">

            <label

              htmlFor="contrasena"

              className="mb-1 block text-sm font-bold text-gray-900"

            >

              CONTRASEÑA

            </label>

            <p className="mb-2 text-xs text-gray-600">

              Mínimo 12 caracteres

            </p>

            <input

              id="contrasena"

              type="password"

              autoComplete="current-password"

              value={contrasena}

              onChange={(e) => {

                setContrasena(e.target.value);

                setMensaje("");

              }}

              className="h-10 w-full rounded-xl border-2 border-gray-800 bg-white px-4 text-base text-gray-900 outline-none focus:border-red-600"

            />

          </div>

          {/* ESPACIO RESERVADO PARA ERRORES */}

          <div className="min-h-6 text-center">

            {mensaje && (

              <p

                role="status"

                className="text-sm font-medium text-red-700"

              >

                {mensaje}

              </p>

            )}

          </div>

          {/* RECUPERAR CONTRASEÑA */}

          <div className="pt-2 text-center">

            <button

              type="button"

              onClick={() =>

                setMensaje(

                  "La recuperación de contraseña estará disponible próximamente."

                )

              }

              className="text-sm font-semibold text-gray-900 underline"

            >

              OLVIDÉ MI CONTRASEÑA

            </button>

          </div>

          {/* BOTON ENTRAR */}

          <button

            type="submit"

            className="mx-auto block w-1/2 rounded-xl border-2 border-gray-800 bg-white py-2 text-base font-bold text-gray-900 shadow-sm transition hover:bg-gray-100 active:bg-gray-200"

          >

            ENTRAR

          </button>

        </form>

      </section>

    </main>

  );

}