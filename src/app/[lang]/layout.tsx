import "bootstrap/dist/css/bootstrap.min.css";
import "../../assets/sass/global.scss";
import Script from "next/script";
import Footer from "@/src/layout/Footer";
import HeaderWrapper from "@/src/layout/HeaderWrapper";
import StoreProvider from "../StoreProvider";
import ToastProvider from "../../components/ToastProvider";
import AOSProvider from "../../components/AOSProvider";
import { getDictionary } from "./dictionaries";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "az" }, { lang: "en" }];
}

export default async function RoutesLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const currentLang = lang === "az" ? "az" : "en";
  const dict = await getDictionary(currentLang);

  return (
    <html lang={currentLang} suppressHydrationWarning>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <StoreProvider>
          <AOSProvider>
            <HeaderWrapper lang={currentLang} dict={dict} />
            <main className="flex-grow">{children}</main>
            <Footer />
            <ToastProvider />
          </AOSProvider>
        </StoreProvider>
        <Script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}