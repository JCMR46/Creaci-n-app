import type { MetadataRoute } from "next";

 

export default function manifest(): MetadataRoute.Manifest {

  return {

    id: "/",

    name: "APP EESS",

    short_name: "APP EESS",

    description:

      "Aplicación privada de gestión operativa de estaciones de servicio",

    start_url: "/",

    scope: "/",

    display: "standalone",

    background_color: "#FFF1EF",

    theme_color: "#FFF1EF",

    lang: "es",

    icons: [

      {

        src: "/icon-192.png",

        sizes: "192x192",

        type: "image/png",

      },

      {

        src: "/icon-512.png",

        sizes: "512x512",

        type: "image/png",

      },

    ],

  };

}