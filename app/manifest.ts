import type { MetadataRoute } from "next";

export default function manifest():
MetadataRoute.Manifest {
    return {
        name: "IMSU Exam Prep",
        short_name: "IMSU Prep",
        description: "Prepare smarter for your IMSU examinations.",
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#15803d",
        orientation: "portrait",
        icons: [{
            src: "./favicon.ico",
            sizes: "192x192",
            type: "image/png"
        },
        {
            src: "./favicon.ico",
            sizes: "512x512",
            type: "image/png",
        }
    ],
    };
}