import { type Backend, createActor } from "@/backend";
import type { ChatMessage } from "@/backend.d";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";

export function useChat(activeMemberId: string, activeMemberName: string) {
  const { actor, isFetching } = useActor<Backend>(createActor);
  const queryClient = useQueryClient();

  const messagesQuery = useQuery<ChatMessage[]>({
    queryKey: ["chatMessages"],
    queryFn: async () => {
      if (!actor) return [];
      const backendActor = actor as unknown as {
        getChatMessages: () => Promise<
          Array<{
            id: string;
            content: string;
            timestamp: bigint;
            senderName: string;
            senderId: string;
          }>
        >;
      };
      const msgs = await backendActor.getChatMessages();
      return msgs.sort((a, b) => Number(a.timestamp) - Number(b.timestamp));
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 3000,
  });

  const sendMutation = useMutation({
    mutationFn: async (content: string) => {
      if (!actor) throw new Error("Actor not ready");
      const backendActor = actor as unknown as {
        sendChatMessage: (
          senderId: string,
          senderName: string,
          content: string,
        ) => Promise<void>;
      };
      await backendActor.sendChatMessage(
        activeMemberId,
        activeMemberName,
        content,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["chatMessages"] });
    },
  });

  const sendMessage = useCallback(
    (content: string) => {
      if (content.trim()) {
        sendMutation.mutate(content.trim());
      }
    },
    [sendMutation],
  );

  return {
    messages: messagesQuery.data ?? [],
    isLoading: messagesQuery.isLoading,
    isSending: sendMutation.isPending,
    sendMessage,
  };
}
