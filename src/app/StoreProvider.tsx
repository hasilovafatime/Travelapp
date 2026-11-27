"use client";
import { ReactNode } from "react";
import { Provider } from "react-redux";
import { store } from "./store"; 
import { CartProvider } from "react-use-cart";
import { WishlistProvider } from "react-use-wishlist";
import RouteGuard from "../components/Routeguard";

export default function StoreProvider({ children }: { children: ReactNode }) {
  return <Provider store={store}>
    <RouteGuard>
    <CartProvider>
    <WishlistProvider>
{children}
</WishlistProvider>
  </CartProvider>
  </RouteGuard>
    </Provider>;
}