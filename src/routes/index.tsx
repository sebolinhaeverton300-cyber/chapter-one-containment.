import { createFileRoute } from "@tanstack/react-router";
import type { ReactElement } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Laboratório do Dr. Frankenstein – Capítulo 1" },
      { name: "description", content: "Capítulo 1: O Prisioneiro. Fuja do laboratório do Dr. Frankenstein." },
    ],
  }),
  component: Index,
});

function Index(): ReactElement {
  return (
    <iframe
      src="/jogo/frankenstein.html"
      title="Laboratório do Dr. Frankenstein"
      allow="fullscreen; autoplay"
      className="fixed inset-0 h-screen w-screen border-0 bg-black"
    />
  );
}