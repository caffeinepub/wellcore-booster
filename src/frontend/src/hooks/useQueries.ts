import { useMutation, useQuery } from "@tanstack/react-query";
import type { Faq, ProductTier, Testimonial } from "../backend.d.ts";
import { useActor } from "./useActor";

export function useGetTestimonials() {
  const { actor, isFetching } = useActor();
  return useQuery<Testimonial[]>({
    queryKey: ["testimonials"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTestimonials();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useGetFaqs() {
  const { actor, isFetching } = useActor();
  return useQuery<Faq[]>({
    queryKey: ["faqs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFaqs();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useGetProductTiers() {
  const { actor, isFetching } = useActor();
  return useQuery<ProductTier[]>({
    queryKey: ["productTiers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProductTiers();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useSubscribeEmail() {
  const { actor } = useActor();
  return useMutation<string, Error, string>({
    mutationFn: async (email: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.subscribeEmail(email);
    },
  });
}
