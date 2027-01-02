import { LangProvider } from "@/components/explore/Lang";

export default function ExploreLayout({ children }: { children: React.ReactNode }) {
  return <LangProvider>{children}</LangProvider>;
}
