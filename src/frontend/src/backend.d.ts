import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: bigint;
    title: string;
    description: string;
    affiliateUrl: string;
    imageUrl: string;
    category: string;
    price: string;
}
export interface backendInterface {
    addProduct(title: string, description: string, imageUrl: string, affiliateUrl: string, category: string, price: string): Promise<void>;
    getAllProducts(): Promise<Array<Product>>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    initializeSampleProducts(): Promise<void>;
    searchProducts(keyword: string): Promise<Array<Product>>;
}
