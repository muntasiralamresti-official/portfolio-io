export default function manifest() {
  return {
    name: "Muntasir Alam Resti — Portfolio",
    short_name: "Muntasir",
    description:
      "Full-Stack & UI Developer from Dhaka, Bangladesh. Building web applications under CLICK2IT BD.",
    start_url: "/",
    display: "standalone",
    background_color: "#050507",
    theme_color: "#8B5CF6",
    icons: [
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
