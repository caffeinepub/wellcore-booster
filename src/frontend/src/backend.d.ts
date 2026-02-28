import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Testimonial {
    name: string;
    role: string;
    quote: string;
    rating: bigint;
}
export interface Faq {
    question: string;
    answer: string;
}
export interface ProductTier {
    id: bigint;
    name: string;
    description: string;
    discount: bigint;
    price: Price;
}
export interface Price {
    description: string;
    currency: string;
    amount: bigint;
}
export interface backendInterface {
    getAllSubscribers(adminId: Principal): Promise<Array<string>>;
    getFaqs(): Promise<Array<Faq>>;
    getProductTiers(): Promise<Array<ProductTier>>;
    getTestimonials(): Promise<Array<Testimonial>>;
    isSubscribed(email: string): Promise<boolean>;
    subscribeEmail(email: string): Promise<string>;
}
