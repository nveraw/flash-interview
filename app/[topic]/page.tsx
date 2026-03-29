"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { use } from "react";
import FlashDeck from "../components/FlashDeck";

export default function Topic({
  params,
}: {
  params: Promise<{ topic: string }>;
}) {
  const { topic } = use(params);
  const router = useRouter();

  const queryClient = new QueryClient();

  const encodedTopic = decodeURIComponent(topic).replace(/[<>]/g, "");
  if (!encodedTopic || !encodedTopic.trim()) {
    return router.replace("/");
  }

  return (
    <QueryClientProvider client={queryClient}>
      <FlashDeck topic={encodedTopic} />
    </QueryClientProvider>
  );
}
