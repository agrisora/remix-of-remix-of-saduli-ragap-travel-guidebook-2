import { createFileRoute } from "@tanstack/react-router";

import { Guidebook } from "@/components/guidebook/Guidebook";

const title = "Guidebook City Tour Garut — Saduli Ragap";
const description =
  "Penawaran paket gathering City Tour Garut 2 hari 1 malam: malam fun games, jeep sunrise Gunung Guntur, dan hotel 1 malam bersama Saduli Ragap.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <Guidebook />;
}
