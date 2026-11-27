import Main from "@/src/components/Main";
import { getDictionary } from "./dictionaries";

export default async function page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return <Main dict={dict} lang={lang} />;
}